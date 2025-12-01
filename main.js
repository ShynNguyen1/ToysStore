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

// Middleware to log requests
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
        
        if (!name || !price) {
            return res.render('newToy', { 
                error: 'Please fill in name and price!',
                formData: { name: name || '', price: price || '', picture: picture || '' }
            })
        }
        
        // Validate price is a valid number
        const priceNum = Number.parseFloat(price)
        if (isNaN(priceNum) || priceNum <= 0) {
            return res.render('newToy', { 
                error: 'Please enter a valid price (must be a positive number)!',
                formData: { name: name || '', price: price || '', picture: picture || '' }
            })
        }
        
        const newToy = {
            name: name,
            price: priceNum
        }
        
        // Add picture only if provided
        if (picture && picture.trim() !== '') {
            newToy.picture = picture.trim()
        }
        
        await insertToy(newToy)
        console.log('New toy added:', newToy)
        res.redirect('/all')
    } catch (error) {
        console.error('Error adding toy:', error)
        res.status(500).send('An error occurred while adding the toy: ' + error.message)
    }
})

app.get('/new', (req, res) => {
    res.render('newToy', { error: null, formData: { name: '', price: '', picture: '' } })
})
app.get('/new-toys', (req, res) => {
    res.render('newToys', { error: null, formData: { name: '', price: '', picture: '' } })
})
app.post('/new-toys', async (req, res) => {
    try {
        const name = req.body.txtName
        const price = req.body.txtPrice
        const picture = req.body.txtPicUrl
        
        if (!name || !price) {
            return res.render('newToys', { 
                error: 'Please fill in name and price!',
                formData: { name: name || '', price: price || '', picture: picture || '' }
            })
        }
        
        // Validate price is a valid number
        const priceNum = Number.parseFloat(price)
        if (isNaN(priceNum) || priceNum <= 0) {
            return res.render('newToys', { 
                error: 'Please enter a valid price (must be a positive number)!',
                formData: { name: name || '', price: price || '', picture: picture || '' }
            })
        }
        
        const newToy = {
            name: name,
            price: priceNum
        }
        
        // Add picture only if provided
        if (picture && picture.trim() !== '') {
            newToy.picture = picture.trim()
        }
        
        await insertToy(newToy)
        console.log('New toy added:', newToy)
        res.redirect('/all')
    } catch (error) {
        console.error('Error adding toy:', error)
        res.status(500).send('An error occurred while adding the toy: ' + error.message)
    }
})
app.get('/all', async (req, res) => {
    try {
        let all = await getAllToys()
        res.render('allToy', { all: all })
    } catch (error) {
        console.error('Error getting toys list:', error)
        res.status(500).send('An error occurred while getting the toys list: ' + error.message)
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
const HOST = process.env.HOST || '0.0.0.0'

app.listen(PORT, HOST, () => {
    console.log("Server is running!")
    console.log(`Local:   http://localhost:${PORT}`)
    console.log(`Network: http://192.168.1.12:${PORT}`)
    console.log(`Public:  http://27.76.186.15:${PORT}`)
    console.log(`\nServer is listening on all interfaces (0.0.0.0:${PORT})`)
})
