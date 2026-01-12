
const bcrypt = require('bcryptjs')
const express = require('express')
const { createDbPool } = require('../../../services/db/db')



class Auth {
    constructor(login, pass) {
        this.login = login
        this.pass = pass

    }


    async getUser() {


        try {

            // Используем параметризованный запрос для получения пользователя по имени
            this.db = await createDbPool();
            const result = await this.db.request()
                .input('username', this.login)
                .query('SELECT * FROM users WHERE name = @username');

            if (result.recordset.length === 0) {
                return { mess: 'Пользователь не найден!', user: null, flag: false, data: [] }
            }
            const users = result.recordset;
            let matchedUser = null;
            // Проверяем пароли асинхронно с помощью цикла for

            for (const user of users) {
                const isMatch = await bcrypt.compare(this.pass, user.password);
                if (isMatch) {
                    matchedUser = user;
                    break; // Выходим из цикла, если нашли совпадение
                }
            }
            if (!matchedUser) {
                return { mess: 'Не верный пароль!', user: null, flag: false, data: [] }

            }
            return { mess: '', flag: true, user: matchedUser, data: [] }
        }
        catch (e) {
            console.log(e)
        }

    }

    async connectUserAccountsResourse(incriment, role) {
        try {
            const postModel = `SELECT   
     a.name AS nameAccount,
r.incriment AS idResourse
                    FROM accountUsers au
            JOIN accounts a ON au.uniqAccountID = a.incriment
             JOIN resourse r ON au.uniqAccountID = r.uniqAccountID
             WHERE
    au.uniqUsersID = @uniqUsersID;`;
            this.db = await createDbPool();
            const results = await this.db.request()
                .input('uniqUsersID', Number(incriment))
                .query(postModel)
            return results.recordset

        }
        catch (e) {
            console.log(e)
        }

    }

}


module.exports = { Auth }