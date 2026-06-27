import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI

let cache = global.mongoose || { conn: null, promise: null }

if (!global.mongoose) {
    global.mongoose = cache
}

async function ConnectDb() {
    if (cache.conn) {
        return cache.conn
    }
    if (!cache.promise) {
        cache.promise = mongoose.connect(MONGODB_URI).then((mongoose) => {
            console.log("mongo connect")
            return mongoose
        });
    }
    cache.conn = await cache.promise

    return cache.conn
}


export default ConnectDb

