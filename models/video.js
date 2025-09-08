const mongoose = require("mongoose")

const VideoSchema = new mongoose.Schema({
    videoId: { type: String },
    title: { type: String },
    channel: { type: String },
    thumbnail: { type: String },
    duration: { type: String }
})

const VideoModel = mongoose.model("video", VideoSchema)
module.exports = VideoModel