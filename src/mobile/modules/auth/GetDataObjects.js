
const { GetParams } = require('../getParams/GetParams')
const { createDbPool, sql } = require('../../../services/db/db')
class GetDataObjects {
    constructor(incriment, role) {
        this.incriment = incriment
        this.role = role


    }

    async init() {
        let datas;
        let result;
        try {
            switch (this.role) {
                case 'Курсор':
                    datas = await this.getAccountsAddListKursor() //получем данные из БД по объектам wialona

                    result = await this.getAccountGroupsAndObjects(datas) //получем данные из БД по объектам wialona
                    return result

                case 'Интегратор':
                    datas = await this.getAccountsAddListIntegrator(this.incriment) //получем данные из БД по объектам wialona
                    result = await this.getAccountGroupsAndObjects(datas) //получем данные из БД по объектам wialona
                    return result

                case 'Сервис-инженер':
                    datas = await this.getAccountsAddListIngener(this.incriment) //получем данные из БД по объектам wialona
                    result = await this.getAccountGroupsAndObjects(datas) //получем данные из БД по объектам wialona
                    return result


                default: result = await this.getUserGroupsAndObjects(this.incriment) //получем данные из БД по объектам wialona
                    return result
            }

        }
        catch (e) {
            console.log(e)
        }
    }

    getAccountsAddListKursor = async () => {

        this.db = await createDbPool();
        try {
            let accountResult = await this.db.request()
                .query(`
                SELECT 
                    incriment AS inc_account,
                    name,
                    uniqCreater,
                    idx AS id
                FROM accounts;
            `);
            return accountResult.recordset
        }
        catch (e) {
            console.log(e)
        }
    }


    getAccountsAddListIngener = async (userId) => {
        this.db = await createDbPool();
        try {
            let accountResult = await this.db.request()
                .input('incriment', sql.Int, Number(userId))
                .query(`
                SELECT 
                    incriment AS inc_account,
                    name,
                    uniqCreater,
                    idx AS id
                FROM accounts WHERE uniqCreater=@incriment;
            `);
            return accountResult.recordset
        }
        catch (e) {
            console.log(e)
        }
    }


    getAccountsAddListIntegrator = async (userId) => {
        try {
            this.db = await createDbPool();

            // Получаем creater для данного userId
            let userResult = await this.db.request()
                .input('userId', sql.Int, Number(userId))
                .query(`
                SELECT 
                    incriment 
                FROM users 
                WHERE creater = @userId;
            `);

            let createrId = userResult.recordset.map(e => e.incriment)
            // Получаем аккаунты пользователя
            let accountResult = await this.db.request()
                .input('incriment', sql.Int, Number(userId))
                .query(`
                SELECT 
                    incriment AS inc_account,
                    name,
                    uniqCreater,
                    idx AS id
                FROM accounts;
            `);

            let accounts = accountResult.recordset.filter(it => it.uniqCreater === Number(userId) || createrId.includes(it.uniqCreater));
            return accounts
        }
        catch (e) {
            console.log(e)
        }
    }

    getUserGroupsAndObjects = async (userId) => {
        try {
            this.db = await createDbPool();

            // Получаем группы и объекты, связанные с данным пользователем
            let groupAndObjectResult = await this.db.request()
                .input('userId', sql.Int, Number(userId))
                .query(`
                SELECT 
                    g.incriment AS inc_group, 
                    g.nameGroup, 
                    g.idx AS group_id,
                    o.incriment AS inc_object, 
                    o.objectname,
                    o.gosnomerobject,
                    o.idx AS object_id,
                       o.typeobject,
                       o.imeidevice
                FROM usersGroups ug
                JOIN groups g ON ug.uniqGroupID = g.incriment
                JOIN groupsAndObjects go ON g.incriment = go.uniqGroupID
                JOIN objects o ON go.uniqObjectID = o.incriment
                WHERE ug.uniqUsersID = @userId
                ORDER BY g.incriment, o.incriment;
            `);
            // Обработка групп и объектов
            const groups = groupAndObjectResult.recordset.reduce((acc, row) => {
                if (!acc[row.inc_group]) {
                    acc[row.inc_group] = {
                        inc_group: row.inc_group,
                        group_name: row.nameGroup,
                        group_id: row.group_id,
                        objects: []
                    };
                }
                acc[row.inc_group].objects.push({
                    inc_object: row.inc_object,
                    object_name: row.objectname,
                    object_id: row.object_id,
                    typeobject: row.typeobject,
                    group_name: row.nameGroup,
                    group_id: row.group_id,
                    imeidevice: row.imeidevice,
                    gosnomer: row.gosnomerobject
                });
                return acc;
            }, {});

            // Получаем объекты, которые не принадлежат ни одной группе, но связаны с пользователем
            let ungroupedObjectsResult = await this.db.request()
                .input('userId', sql.Int, Number(userId))
                .query(`
                SELECT 
                    o.incriment AS inc_object, 
                    o.objectname,
                    o.idx AS object_id,
                       o.typeobject,
                         o.gosnomerobject,
                          o.imeidevice
                FROM usersObjects uo
                JOIN objects o ON uo.uniqObjectID = o.incriment
                WHERE uo.uniqUsersID = @userId
                ORDER BY o.incriment;
            `);

            let accounts = [{
                user_id: userId,
                groups: Object.values(groups),
                ungroupedObjects: ungroupedObjectsResult.recordset.map(row => ({
                    inc_object: row.inc_object,
                    object_name: row.objectname,
                    object_id: row.object_id,
                    typeobject: row.typeobject,
                    imeidevice: row.imeidevice,
                    gosnomer: row.gosnomerobject
                }))
            }];

            // Обновляем объекты в группах и вне групп
            await Promise.all([
                // ГРУППЫ
                ...accounts[0].groups.map(async (group) => {
                    const enrichedObjects = await Promise.all(
                        group.objects.map(async (obj) => {
                            const params = await GetParams.loadParamsViewList(
                                obj.object_name,
                                obj.object_id,
                                obj
                            );

                            // если нет данных/конфига — выкидываем объект
                            if (!params) return null;

                            const cleanParams = JSON.parse(JSON.stringify(params));
                            Object.assign(obj, cleanParams);   // как и раньше: кладём [0]..[7] в объект
                            return obj;
                        })
                    );

                    // оставляем только те, у кого есть конфиг/params
                    group.objects = enrichedObjects.filter(Boolean);
                }),

                // БЕЗ ГРУППЫ
                (async () => {
                    const enrichedUngrouped = await Promise.all(
                        accounts[0].ungroupedObjects.map(async (obj) => {
                            const params = await GetParams.loadParamsViewList(
                                obj.object_name,
                                obj.object_id,
                                obj
                            );

                            if (!params) return null;

                            const cleanParams = JSON.parse(JSON.stringify(params));
                            Object.assign(obj, cleanParams);
                            return obj;
                        })
                    );

                    accounts[0].ungroupedObjects = enrichedUngrouped.filter(Boolean);
                })()
            ]);

            return accounts;
        } catch (err) {
            console.error('Ошибка при получении данных:', err);
        }
    };


    getAccountGroupsAndObjects = async (accounts) => {
        try {
            this.db = await createDbPool();

            // Параллельно получаем группы и объекты для всех аккаунтов
            await Promise.all(accounts.map(async (account) => {
                // Получаем группы и объекты для каждого аккаунта
                let groupAndObjectResult = await this.db.request()
                    .input('accountId', sql.Int, account.inc_account)
                    .query(`
                    SELECT 
                        g.incriment AS inc_group, 
                        g.nameGroup, 
                        g.idx AS group_id,
                        o.incriment AS inc_object, 
                        o.objectname,
                        o.idx AS object_id,
                        o.typeobject,
                          o.gosnomerobject,
                           o.imeidevice
                    FROM accountGroups ag
                    JOIN groups g ON ag.uniqGroupID = g.incriment
                    JOIN groupsAndObjects go ON g.incriment = go.uniqGroupID
                    JOIN objects o ON go.uniqObjectID = o.incriment
                    WHERE ag.uniqAccountID = @accountId
                    ORDER BY g.incriment, o.incriment;
                `);

                // Обработка групп и объектов
                const groups = groupAndObjectResult.recordset.reduce((acc, row) => {
                    if (!acc[row.inc_group]) {
                        acc[row.inc_group] = {
                            inc_group: row.inc_group,
                            group_name: row.nameGroup,
                            group_id: row.group_id,
                            objects: []
                        };
                    }
                    acc[row.inc_group].objects.push({
                        inc_object: row.inc_object,
                        object_name: row.objectname,
                        object_id: row.object_id,
                        typeobject: row.typeobject,
                        group_name: row.nameGroup,
                        group_id: row.group_id,
                        imeidevice: row.imeidevice,
                        gosnomer: row.gosnomerobject

                    });
                    return acc;
                }, {});

                // Получаем объекты, которые не принадлежат ни одной группе
                let ungroupedObjectsResult = await this.db.request()
                    .input('accountId', sql.Int, account.inc_account)
                    .query(`
                    SELECT 
                        o.incriment AS inc_object, 
                        o.objectname,
                        o.idx AS object_id,
                           o.typeobject,
                             o.gosnomerobject,
                              o.imeidevice
                    FROM accountObjects ao
                    JOIN objects o ON ao.uniqObjectID = o.incriment
                    LEFT JOIN groupsAndObjects go ON o.incriment = go.uniqObjectID
                    WHERE ao.uniqAccountID = @accountId
                    AND go.uniqObjectID IS NULL
                    ORDER BY o.incriment;
                `);
                // Обновляем данные объектов
                account.groups = Object.values(groups);
                account.ungroupedObjects = ungroupedObjectsResult.recordset.map(row => ({
                    inc_object: row.inc_object,
                    object_name: row.objectname,
                    object_id: row.object_id,
                    typeobject: row.typeobject,
                    imeidevice: row.imeidevice,
                    gosnomer: row.gosnomerobject
                }));
                await this.getStruktura(account)
            }));


            return accounts;
        } catch (err) {
            console.error('Ошибка при получении данных:', err);
        }
    }

    async getStruktura(account) {

        // Обновляем объекты в группах и вне групп
        await Promise.all([
            // ГРУППЫ
            ...account.groups.map(async (group) => {
                const enrichedObjects = await Promise.all(
                    group.objects.map(async (obj) => {
                        const params = await GetParams.loadParamsViewList(
                            obj.object_name,
                            obj.object_id,
                            obj
                        );

                        // если нет данных/конфига — выкидываем объект
                        if (!params) return null;

                        const cleanParams = JSON.parse(JSON.stringify(params));
                        Object.assign(obj, cleanParams);   // как и раньше: кладём [0]..[7] в объект
                        return obj;
                    })
                );

                // оставляем только те, у кого есть конфиг/params
                group.objects = enrichedObjects.filter(Boolean);
            }),

            // БЕЗ ГРУППЫ
            (async () => {
                const enrichedUngrouped = await Promise.all(
                    account.ungroupedObjects.map(async (obj) => {
                        const params = await GetParams.loadParamsViewList(
                            obj.object_name,
                            obj.object_id,
                            obj
                        );

                        if (!params) return null;

                        const cleanParams = JSON.parse(JSON.stringify(params));
                        Object.assign(obj, cleanParams);
                        return obj;
                    })
                );

                account.ungroupedObjects = enrichedUngrouped.filter(Boolean);
            })()
        ]);
        return account
    }
}



module.exports = { GetDataObjects }