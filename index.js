const express = require('express');
const mongoose = require('mongoose')
const cors = require('cors')
const VideoModel = require("./models/video")
require('dotenv').config()

const app = express()

const frontendPath = "http://localhost:8081"

app.use(cors({
    origin: frontendPath
    })
)

app.use(express.json())

const apiKey = "AIzaSyCdGiH81bBoxrfZ0Ne8cWtLtwMV9X3MlSs"

mongoose.connect("mongodb+srv://nssha:nama1234@cluster0.gthvrgs.mongodb.net/video-app?retryWrites=true&w=majority&appName=Cluster0")
  .then(() => {
    console.log("Connected to MongoDB")
  })
.catch( (error) => {
  console.log(error)
})

app.get("/fetch_videos", async (req, res) => {
    const videos = await VideoModel.find().lean() 
    const videoIdArray = []

    videos.forEach((video) => videoIdArray.push(video.videoId))

    const videoIds = videoIdArray.join(",")

    const response = await fetch(`https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails&id=${videoIds}&key=${apiKey}`, { method: "GET" })

    const data = await response.json()

    const videoArray = []

    const items = await data.items
    
    for(let i = 0; i < items.length; i++)
    {
      const video = await VideoModel.findOne({ videoId: items[i].id })

      video.title = items[i].snippet.title
      video.channel = items[i].snippet.channelTitle
      video.thumbnail = items[i].snippet.thumbnails.default.url
      video.duration = items[i].contentDetails.duration

      await video.save()
    }

    items.forEach((video) => {
        videoArray.push({ videoId: video.id, title: video.snippet.title, channel: video.snippet.channelTitle, thumbnail: video.snippet.thumbnails.default.url,
                        duration: video.contentDetails.duration })
    })

    res.json(videoArray)
})

app.listen(process.env.PORT || 3001, () => {
  console.log("Server is running. ")
})  

