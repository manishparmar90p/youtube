import mongoose, {Schema, Types} from "mongoose"
import { Video } from "./video.model"

const playlistSchema= new Schema({
    
    videos:{
        type : Schema.Types.ObjectId,
        ref: Video,
    },
    name:{
        type: String,
        required: true,
        lowecase : true,
        index : true,
    },
    description: {
        type :String,
        required: true,
    },
    owner:{
        type:Schema.Types.ObjectId,
        ref: User,
    },  
},
{
    timestamps: true,

}
)

export const playlist = mongoose.model(playlist, "playlistSchema" )

//self