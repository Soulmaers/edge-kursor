const { connection, sql } = require('../../../services/db/db')
const { getData } = require('../../../coreApi/telemetry')
const { getConfig } = require('../../../coreApi/configs')
const Helpers = require('../Helpers')



class GetDataFromContent {
    constructor(id, termin) {
        this.termin = termin
        this.id = id
        this.dayIntervals = null
        this.data = null
    }



    async init() {
        switch (this.termin) {
            case 'engine':
                this.getDateInterval();
                this.data = await getData(this.id, this.tenDaysAgoUnix, this.nowUnix);
                const config = await getConfig(this.id)
                //   this.config = config ? JSON.parse(config) : null
                return this.getEngine(config);
            case 'mileage': this.getDateInterval();
                this.data = await getData(this.id, this.tenDaysAgoUnix, this.nowUnix);
                return this.getMileage();
            case 'oil': this.getDateInterval();
                //  await this.getData();
                await this.getSummary();
                return this.getOil();
            default: return null
        }
    }

    getDateInterval() {
        const tenDaysAgo = new Date();
        tenDaysAgo.setDate(tenDaysAgo.getDate() - 9); // минус 10 дней
        tenDaysAgo.setHours(0, 0, 0, 0); // 00:00:00
        this.tenDaysAgoUnix = Math.floor(tenDaysAgo.getTime() / 1000);
        this.nowUnix = Math.floor(new Date().getTime() / 1000)
        this.dayIntervals = Helpers.getDateIntervals(this.tenDaysAgoUnix, this.nowUnix)
    }

    async getSummary() {
        try {
            const selectBase = ` SELECT TOP 10 data,zapravka,drain,uniq,medium FROM summary WHERE idw = @idw ORDER BY data DESC`
            const pool = await connection
            const results = await pool.request().input('idw', this.id)
                .query(selectBase)
            this.data = results.recordset.sort((a, b) => a.uniq - b.uniq);

        }
        catch (e) {
            console.log(e)
            this.data = []
        }

    }

    getOil() {
        if (!this.data || this.data.length === 0) return [];
        const result = this.data.map(e => {
            const [year, month, day] = e.data.split("-");
            const formatted = `${day}.${month}.${year}`;
            return { ...e, data: formatted }
        })
        const res = result.map(el => ({
            ...el,
            drain: el.drain || 0,
            medium: `${el.medium} л/100км`
        }));

        console.log(res)
        return res
    }

    getMileage() {
        if (!this.data) return null;
        const result = this.dayIntervals.map((e) => {
            const dataInRange = this.data.filter(it => {
                const time = Number(it.time_terminal);
                return time >= e.startUnix && time <= e.endUnix;
            });
            if (dataInRange.length === 0) {
                return { ...e, mileage: '0 км', mediumSpeed: '0 км/ч', maxSpeed: '0 км/ч' }
            }
            else {
                const startExtras = JSON.parse(dataInRange[0].extras)
                const endExtras = JSON.parse(dataInRange[dataInRange.length - 1].extras)
                const mileage = endExtras.mileage - startExtras.mileage
                const mediumSpeed = dataInRange.reduce((acc, e) => acc + Number(e.speed), 0) / dataInRange.length
                const maxSpeed = Math.max(...dataInRange.map(e => Number(e.speed)))
                return { ...e, mileage: `${mileage.toFixed(0)} км`, mediumSpeed: `${mediumSpeed.toFixed(0)} км/ч`, maxSpeed: `${maxSpeed} км/ч` }
            }
        })
        return result
    }


    getEngine(cfg) {
        if (!this.data || !cfg) return null;
        const result = this.dayIntervals.map((e) => {
            const dataInRange = this.data.filter(it => {
                const time = Number(it.time_terminal);
                return time >= e.startUnix && time <= e.endUnix;
            });
            const result = this.moto(dataInRange, e.endUnix, cfg)
            return { ...e, result }
        })
        return result
    }


    moto(data, endOfDayUnix, cfg) {
        const intervals = [];
        let currentInterval = null;
        const config = JSON.parse(cfg[0].config_json)
        const pwrCoef = config.events.engine.pwr ?? 0;
        for (let i = 0; i < data.length; i++) {
            const point = data[i];
            const extras = JSON.parse(point.extras)
            const pwr = extras.pwr ?? null
            const time = Number(point.time_terminal);
            const engineOn = pwr != null && pwr >= pwrCoef;
            if (engineOn) {
                if (!currentInterval) {
                    currentInterval = { start: time, end: null };
                }
            }
            if (!engineOn && currentInterval) {
                currentInterval.end = time;
                intervals.push(currentInterval);
                currentInterval = null;
            }
        }

        // Если последний интервал остался незакрытым — считаем до конца суток
        if (currentInterval) {
            currentInterval.end = endOfDayUnix;
            intervals.push(currentInterval);
        }

        const duration = intervals.reduce((sum, { start, end }) => sum + (end - start), 0);
        const start = intervals.length > 0 ? intervals[0].start : null;
        const finish = intervals.length > 0 ? intervals[intervals.length - 1].end : null;
        const durationTime = duration !== 0 ? Helpers.formatHMS(duration) : 0
        const startTime = start !== null ? Helpers.formatUnixToTime(start) : 0
        const finishTime = finish !== null ? Helpers.formatUnixToTime(finish) : 0
        return {
            duration,
            durationTime,
            start,
            finish,
            startTime,
            finishTime
        };
    }

}

module.exports = GetDataFromContent