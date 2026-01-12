

class Helpers {


    static getDateIntervals(startUnix, endUnix) {
        const intervals = [];

        const startDate = new Date(startUnix * 1000);
        const endDate = new Date(endUnix * 1000);

        const startDay = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
        const endOfDay = new Date(startDay.getTime() + (24 * 60 * 60 * 1000) - 1);

        const endOfDayUnix = Math.floor(endOfDay.getTime() / 1000);

        if (startDay.getTime() <= endDate.getTime()) {

            const day = startDate.getDate().toString().padStart(2, '0'); // Добавляем ведущий ноль, если нужно
            const month = (startDate.getMonth() + 1).toString().padStart(2, '0'); // Месяцы начинаются с 0
            const year = startDate.getFullYear();

            intervals.push({
                date: `${day}.${month}.${year}`, // Формат 01.02.2025
                startUnix: startUnix,
                endUnix: Math.min(endUnix, endOfDayUnix)
            });

            if (endDate.getTime() > endOfDay.getTime()) {
                const nextDayStart = endOfDayUnix + 1;
                intervals.push(...Helpers.getDateIntervals(nextDayStart, endUnix));
            }
        }

        return intervals;
    }

    static formatHMS(unix) {
        const hours = Math.floor(unix / 3600);           // 1 час = 3600 секунд
        const minutes = Math.floor((unix % 3600) / 60);   // Остаток от часов / 60
        const seconds = unix % 60;
        const formattedMinutes = String(minutes).padStart(2, '0');
        const formattedSeconds = String(seconds).padStart(2, '0');
        const formattedDate = `${hours}:${formattedMinutes}:${formattedSeconds}`;
        return formattedDate;
    }
    static formatUnixToTime(unix) {
        const date = new Date(unix * 1000); // из секунд в миллисекунды
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');
        return `${hours}:${minutes}:${seconds}`;
    }



}


module.exports = Helpers