
const express = require('express')
const router = express.Router()
const controllers = require('./controllers/authController')
const getControllers = require('./controllers/getControllers')
const getHistoryEvents = require('./controllers/getHistoryEvents')
const getDataForCharts = require('./controllers/getDataForCharts')
module.exports = router

router.post('/auth', controllers.auth) //авторизация

router.post('/getData', getControllers.getData) //получение данных параметров


router.post('/getAccountResourseID', controllers.getTemplates)



//панель иконс
router.post('/getIconReport', getControllers.getIconReport)




//пдф отчет
router.post('/getPDFReport', getControllers.getPDFReport)



//эвентс
router.get('/devices/:id/trips', getHistoryEvents.getEvents)


//чарт
router.post('/charts/fuel', getDataForCharts.getFuelData)
router.post('/charts/mileage', getDataForCharts.getMileageData)
router.post('/charts/oilInfo', getDataForCharts.getOilInfoData)
router.post('/charts/detalisation', getDataForCharts.getDetalisationData)
router.post('/charts/skdsh', getDataForCharts.getSKDSHData)



//пресет
router.post('/get_preset', getControllers.getpreset)
router.get('/get_meta', getControllers.getMeta)
router.post('/set_config', getControllers.set_config)


