
const { Auth } = require('../modules/auth/Auth')
const { GetDataObjects } = require('../modules/auth/GetDataObjects')
const { GetParams } = require('../modules/getParams/GetParams')

exports.auth = async (req, res) => {

    const login = req.body.login
    const pass = req.body.pass

    const instance = new Auth(login, pass)
    const user = await instance.getUser()
    if (!user.flag) {
        res.json(user)
    }
    else {
        const instance = new GetDataObjects(user.user.incriment, user.user.role)
        const data = await instance.init()
        res.json({ ...user, data: data })
    }
}


exports.getTemplates = async (req, res) => {
    const incriment = req.body.incriment
    const role = req.body.role
    const instance = new Auth()
    const resource = await instance.connectUserAccountsResourse(incriment, role)
    const templates = await GetParams.getTemplatesProperty(resource, 'reports')
    res.json(templates)
}