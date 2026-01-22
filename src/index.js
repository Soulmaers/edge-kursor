// servers/edge/server.js



/*
точка входа сервер edge
маршрутизация запросов и общение с core
отдача фронта по устройству

*/
const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http')
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const passport = require('passport');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env'), quiet: true, });

// --- Публичные маршруты мобильного EDGE-API ---
const routesMobile = require('./mobile/routes');

// --- Десктопный бэк как sub-app ---

const routes = require('./desktop/routes/routes');
const userRoutes = require('./desktop/routes/userRoutes');
const configRoutes = require('./desktop/routes/configRoutes');
const kursorRoutes = require('./desktop/routes/kursorRoutes');



const ControllRetranslations = require('./desktop/services/ControllRetranslations');

const app = express();
const ROOT = path.resolve(__dirname, '../../../');

// ---------- CONFIG ----------
const FRONT_MODE = process.env.FRONT_MODE || 'prod';
const EDGE_HTTPS_PORT = Number(process.env.EDGE_HTTPS_PORT || 3333);
const EDGE_PUSH_TOKEN = process.env.EDGE_PUSH_TOKEN || 'dev-edge-push';
const MOBILE_DIR = path.resolve(ROOT, process.env.MOBILE_DIR || 'front/mobile/client/build');
const MOBILE_DIR2 = path.resolve(ROOT, 'front/desc/build');
// ---------- SECURITY / COMMON ----------
app.set('trust proxy', 1);

app.use(
    helmet({
        contentSecurityPolicy: false,
        hsts: { maxAge: 15552000, includeSubDomains: true, preload: false },
    })
);
app.use(compression());
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true, limit: '50mb' }));
app.use(bodyParser.json({ limit: '50mb' }));

// ----- Internal API + WS-хаб -----
const { InternalAPI } = require('./internal/internalApi');
const { lastStore } = require('./internal/lastStoreSingleton');
const { createWsHub } = require('./services/ws');

const { wss, buckets } = createWsHub({ lastStore });
const internal = new InternalAPI({ buckets, lastStore, token: EDGE_PUSH_TOKEN });

// Приватные EDGE-ручки

app.use('/edge', internal.router);

// ---------- PUBLIC MOBILE API ----------
app.use('/api', routesMobile);

// --- Мобильная статика на /m (всегда, без условий) ---
app.use(
    '/m',
    express.static(MOBILE_DIR, {
        setHeaders(res, p) {
            res.setHeader(
                'Cache-Control',
                p.endsWith('.html')
                    ? 'no-cache, no-store, must-revalidate'
                    : 'public, max-age=604800, immutable'
            );
        },
    })
);

// --- SPA fallback для мобилки на /m ---
app.get(['/m'], (req, res) => {
    return res.sendFile(path.join(MOBILE_DIR, 'index.html'));
});

// --- Конфгуратор десктоп ---
app.use(
    '/cfg',
    express.static(MOBILE_DIR2, {
        setHeaders(res, p) {
            res.setHeader(
                'Cache-Control',
                p.endsWith('.html')
                    ? 'no-cache, no-store, must-revalidate'
                    : 'public, max-age=604800, immutable'
            );
        },
    })
);

// --- SPA fallback для мобилки на /m ---
app.get(['/cfg'], (req, res) => {
    return res.sendFile(path.join(MOBILE_DIR2, 'index.html'));
});

// --- Корень: если это мобильный HTML-запрос — уводим на /m ---
app.get('/', (req, res, next) => {
    const accept = (req.headers.accept || '').toLowerCase();
    const wantsHtml = accept.includes('text/html');
    if (wantsHtml && isMobile(req)) return res.redirect(302, '/m');
    return next();
});

// ---------- DESKTOP SUB-APP ON ROOT (как было) ----------
const desktopApp = express();
// Подключаем cookie-parser до чтения req.cookies
desktopApp.use(cookieParser());
desktopApp.set('trust proxy', 1);
// Инициализация passport
require('./desktop/middleware/passport')(passport); // <-- твой файл стратегии (см. ниже)
desktopApp.use(passport.initialize());
// EJS и views (как было)
desktopApp.set('views', path.resolve(__dirname, './desktop/views'));
desktopApp.set('view engine', 'ejs');

// Паблик десктопа из фронта (как ты хотел)
desktopApp.use('/', express.static(path.resolve(ROOT, 'front/desktop/public')));

// Парсеры
desktopApp.use(express.urlencoded({ extended: true }));
desktopApp.use(express.json());

// Роуты десктопа (как были)
desktopApp.use(routes);
desktopApp.use(userRoutes);
desktopApp.use(configRoutes);
desktopApp.use(kursorRoutes);
new ControllRetranslations();


// Монтируем десктоп-бэк на корень
app.use('/', desktopApp);

// ---------- HTTPS Server + WS Upgrade ----------
const KEY_PATH = path.resolve(ROOT, process.env.SSL_KEY_PATH || 'cursor-gps.ru/certificate.key');
const CERT_PATH = path.resolve(ROOT, process.env.SSL_CERT_PATH || 'cursor-gps.ru/certificate.crt');

const httpsServer = https.createServer(
    {
        key: fs.readFileSync(KEY_PATH),
        cert: fs.readFileSync(CERT_PATH),
    },
    app
);

httpsServer.on('upgrade', (req, socket, head) => {
    if (req.url === '/ws') {
        wss.handleUpgrade(req, socket, head, (ws) => wss.emit('connection', ws, req));
    } else {
        socket.destroy();
    }
});

httpsServer.listen(EDGE_HTTPS_PORT, () =>
    console.log(`EDGE HTTPS :${EDGE_HTTPS_PORT} (mode: ${FRONT_MODE})`)
);



// ВНУТРЕННИЙ HTTP для Core→Edge
const EDGE_HTTP_INTERNAL_PORT = Number(process.env.EDGE_HTTP_INTERNAL_PORT || 3334);
http.createServer(app).listen(EDGE_HTTP_INTERNAL_PORT, () =>
    console.log(`EDGE HTTP INTERNAL :${EDGE_HTTP_INTERNAL_PORT}`)
);



// --- helpers ---
function isMobile(req) {
    const force = (req.query.v || req.headers['x-device'] || '')
        .toString()
        .toLowerCase();
    if (force === 'mobile') return true;
    if (force === 'desktop') return false;
    const ua = (req.headers['user-agent'] || '').toLowerCase();
    return /mobile|android|iphone|ipod|ipad|windows phone|opera mini|opera mobi|kindle|silk/.test(ua);
}
