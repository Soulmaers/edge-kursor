


const { get_events } = require('../../coreApi/events')

exports.getEvents = async (req, res) => {
    const id = req.params.id;
    const time1 = Number(req.query.from); // сек
    const time2 = Number(req.query.to);
    const event = await get_events(id, time1, time2)

    res.json(event)
}


