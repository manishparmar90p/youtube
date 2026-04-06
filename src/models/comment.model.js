import mongoose, {Schema} from "mongoose";

const commentSchema = new Schema({
    video:{
        type: Schema.Types.ObjectId,
        ref: Video,
    },
    content : {
        type : String,
        required : true,
    },
    owner : {
        type: Schema.Types.ObjectId,
        ref: User,
    }
},
{
    timestamp : true
}
)

export const comment = mongoose.model(Comment, "commentSchema")
//self