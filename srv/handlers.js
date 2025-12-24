const cds = require('@sap/cds')

module.exports = cds.service.impl(async function () {

    const { RequestHeaders, RequestItems } = this.entities

    this.before('CREATE', RequestHeaders, async req => {
        if (!req.data.status) {
            req.data.status = 'NEW'
        }
        if (!req.data.priority) {
            req.data.priority = 1
        }
    })

    this.after('CREATE', RequestHeaders, async (data, req) => {
        if (data.items && data.items.length > 0) {
            const tx = req.tx
            const items = data.items.map(i => ({
                ...i,
                parent_ID: data.ID
            }))
            await tx.run(INSERT.into(RequestItems).entries(items))
        }
    })

    this.on('CREATE', RequestItems, async req => {
        return await req.tx.run(req.query)
    })

    this.on('DELETE', RequestHeaders, async req => {
        const tx = req.tx
        const id = req.data.ID
        await tx.run(DELETE.from(RequestItems).where({ parent_ID: id }))
        await tx.run(DELETE.from(RequestHeaders).where({ ID: id }))
        return { ID: id }
    })

})