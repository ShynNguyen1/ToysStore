const { MongoClient } = require('mongodb')
var url = 'mongodb+srv://hoangnvgch190618_db_user:tSOtVPrPvytmbiPn@cluster0.ebw7aq7.mongodb.net/?appName=Cluster0'
const { ObjectId } = require('bson')

// Connection options để xử lý SSL/TLS
const mongoOptions = {
    serverSelectionTimeoutMS: 10000,
    socketTimeoutMS: 45000,
    connectTimeoutMS: 10000,
}
async function insertToy(newToy) {
    let client = null
    try {
        client = new MongoClient(url, mongoOptions)
        await client.connect()
        let db = client.db("Toys")
        let id = await db.collection("products").insertOne(newToy)
        console.log('Đã thêm đồ chơi vào database:', id.insertedId)
        return id
    } catch (error) {
        console.error('Lỗi khi thêm đồ chơi vào database:', error)
        throw error
    } finally {
        if (client) {
            await client.close()
        }
    }
}
async function getAllToys() {
    let client = null
    try {
        client = new MongoClient(url, mongoOptions)
        await client.connect()
        let db = client.db("Toys")
        let results = await db.collection("products").find().toArray()
        return results
    } catch (error) {
        console.error('Lỗi khi lấy danh sách đồ chơi từ database:', error)
        throw error
    } finally {
        if (client) {
            await client.close()
        }
    }
}
async function deleteToyID(id) {
    let client = null
    try {
        client = new MongoClient(url, mongoOptions)
        await client.connect()
        let db = client.db("Toys")
        await db.collection("products").deleteOne({ _id: ObjectId(id) })
    } catch (error) {
        console.error('Lỗi khi xóa đồ chơi từ database:', error)
        throw error
    } finally {
        if (client) {
            await client.close()
        }
    }
}
async function updateToy(id, name, price, picture) {
    let client = null
    try {
        client = new MongoClient(url, mongoOptions)
        await client.connect()
        let db = client.db("Toys")
        await db.collection("products").updateOne({ _id: ObjectId(id) },
            { $set: { "name": name, "price": price, "picture": picture } })
    } catch (error) {
        console.error('Lỗi khi cập nhật đồ chơi trong database:', error)
        throw error
    } finally {
        if (client) {
            await client.close()
        }
    }
}
async function findToyID(id) {
    let client = null
    try {
        client = new MongoClient(url, mongoOptions)
        await client.connect()
        let db = client.db("Toys")
        const toyToEdit = await db.collection("products").findOne({ _id: ObjectId(id) })
        return toyToEdit
    } catch (error) {
        console.error('Lỗi khi tìm đồ chơi trong database:', error)
        throw error
    } finally {
        if (client) {
            await client.close()
        }
    }
}

async function searchToyByName(search) {
    let client = null
    try {
        client = new MongoClient(url, mongoOptions)
        await client.connect()
        let db = client.db("Toys")
        const results = await db.collection("products").find({ name: { $regex: search, $options: 'i' } }).toArray()
        return results
    } catch (error) {
        console.error('Lỗi khi tìm kiếm đồ chơi trong database:', error)
        throw error
    } finally {
        if (client) {
            await client.close()
        }
    }
}



module.exports = { insertToy, getAllToys, deleteToyID, updateToy, findToyID, searchToyByName }