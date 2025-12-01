var express = require('express')
const { ObjectId } = require('bson')
const { insertToy, getAllToys,
    deleteToyID, updateToy,
    findToyID, searchToyByName } = require('./productService')
const hbs = require('hbs')
const path = require('path')
var app = express()

app.set('view engine', 'hbs')
app.set('views', path.join(__dirname, 'views'))
app.use(express.urlencoded({ extended: true }))

// Middleware để log requests
app.use((req, res, next) => {
    if (req.method === 'POST') {
        console.log('POST Request:', req.url, 'Body:', req.body)
    }
    next()
})

app.get('/', (req, res) => {
    res.render('home')
})
app.post('/new', async (req, res) => {
    try {
        const name = req.body.txtName
        const price = req.body.txtPrice
        const picture = req.body.txtPicUrl
        
        if (!name || !price || !picture) {
            return res.status(400).send('Vui lòng điền đầy đủ thông tin!')
        }
        
        const newToy = {
            name: name,
            price: Number.parseFloat(price),
            picture: picture
        }
        
        await insertToy(newToy)
        console.log('Đã thêm đồ chơi mới:', newToy)
        res.redirect('/all')
    } catch (error) {
        console.error('Lỗi khi thêm đồ chơi:', error)
        res.status(500).send('Có lỗi xảy ra khi thêm đồ chơi: ' + error.message)
    }
})

app.get('/new', (req, res) => {
    res.render('newToy')
})
app.get('/new-toys', (req, res) => {
    res.render('newToys')
})
app.post('/new-toys', async (req, res) => {
    try {
        const name = req.body.txtName
        const price = req.body.txtPrice
        const picture = req.body.txtPicUrl
        
        if (!name || !price || !picture) {
            return res.status(400).send('Vui lòng điền đầy đủ thông tin!')
        }
        
        const newToy = {
            name: name,
            price: Number.parseFloat(price),
            picture: picture
        }
        
        await insertToy(newToy)
        console.log('Đã thêm đồ chơi mới:', newToy)
        res.redirect('/all')
    } catch (error) {
        console.error('Lỗi khi thêm đồ chơi:', error)
        res.status(500).send('Có lỗi xảy ra khi thêm đồ chơi: ' + error.message)
    }
})
app.get('/all', async (req, res) => {
    try {
        let all = await getAllToys()
        res.render('allToy', { all: all })
    } catch (error) {
        console.error('Lỗi khi lấy danh sách đồ chơi:', error)
        res.status(500).send('Có lỗi xảy ra khi lấy danh sách đồ chơi: ' + error.message)
    }
})
app.get('/delete', async (req, res) => {
    const id = req.query.id
    await deleteToyID(id)
    res.redirect('/all')
})
app.post('/edit', async (req, res) => {
    const id = req.body.id
    const name = req.body.txtName
    const price = req.body.txtPrice
    const picture = req.body.txtPicUrl
    await updateToy(id, name, price, picture)
    res.redirect('/all')
})

app.get('/edit', async (req, res) => {
    const id = req.query.id
    const toyToEdit = await findToyID(id)
    res.render('edit', { toy: toyToEdit })
})
app.post('/search', async (req, res) => {
    const searchs = req.body.txtSearch
    const results = await searchToyByName(searchs)
    res.render('allToy', { all: results })
})
hbs.registerHelper('checkPrice', function (price) {
    return price >= 500;
})
const PORT = process.env.PORT || 4000
app.listen(PORT)
console.log("Server is running!")
