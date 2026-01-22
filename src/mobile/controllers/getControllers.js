
const axios = require('axios');
const { ReportsControllClass } = require('../../desktop/modules/reportsModule/class/ReportsControllClass')
const PDFClassReports = require('../../desktop/modules/downFile/PDFClassReport')
const { GetDataObjects } = require('../modules/auth/GetDataObjects')
const GetDataFromContent = require('../modules/getIconReports/GetIconReport')
const { get_pdf } = require('../../coreApi/report')

const { MetaService } = require('../../services/getPreset/services/MetaService')
const { PresetService } = require('../../services/getPreset/services/PresetService')

exports.getData = async (req, res) => {
    const id = req.body.id
    const role = req.body.role
    const instance = new GetDataObjects(id, role)
    const data = await instance.init()
    res.json({ data: data })

}
exports.getIconReport = async (req, res) => {
    const id = req.body.objectId
    const termin = req.body.termin
    const instance = new GetDataFromContent(id, termin)
    const data = await instance.init()
    // console.log(data)
    res.json(data)

}


//тестовые контроллеры по конфигуратору


exports.getMeta = async (req, res) => {
    console.log('мета')
    const instansMeta = new MetaService()
    const meta = await instansMeta.getMeta()
    res.json({ meta })
}
exports.getpreset = async (req, res) => {
    const typeId = Number(req.body.value)
    console.log(typeId)

    const instancePreset = new PresetService()
    const preset = await instancePreset.buildPresetByType(typeId)
    res.json(preset)
}

exports.set_config = async (req, res) => {
    const config = req.body.cfg
    console.log(config)


    res.json({ message: 'ок' })
}


















const https = require('https');

const httpsAgent = new https.Agent({
    // лучше подложить свой CA; для проверки можно временно отключить
    rejectUnauthorized: false,
    servername: 'cursor-gps.ru', // SNI под ваш сертификат
});


exports.getPDFReport = async (req, res) => {
    const fs = require('fs');
    const path = require('path');
    const object = req.body.global
    console.log(object)

    //   const reporttest = await get_pdf(object)
    const instance = new ReportsControllClass(object)
    const globalData = await instance.init()

    const data = globalData.map(e => [e.statistic, e.component, e.graphic])
    const titleName = object[0].nameTemplates
    const nameObjects = object.map(e => e.objectName)
    const filePath = path.join(__dirname, `rep_${Date.now()}.pdf`);
    const instancePDF = new PDFClassReports(nameObjects, titleName, data, filePath);

    const report = await instancePDF.init();

    // Проверка, что файл создан
    if (!fs.existsSync(report)) {
        return res.status(500).send('Файл не создан');
    }



    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="report.pdf"');
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');

    // Поток + удаление после отправки
    const fileStream = fs.createReadStream(report);

    fileStream.pipe(res);

    fileStream.on('close', () => {
        fs.unlink(report, (err) => {
            if (err) console.error('Ошибка при удалении файла:', err);
            else console.log('PDF успешно удалён:');
        });
    });

}


//exports.get




