import { model, Schema } from "mongoose";
import { TClient } from "./client.interface";


const clientSchema = new Schema<TClient>({
    name: {
        type: String,
        required: true
    },
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true

    },
    email: {
        type: String,
        required: true, 
        unique: true
    },
    img: {
            type: String
        },
    location: {
        type: String
    },
    occupation: {
        type: String
    },
    status: {
        type: String,
        required: true, 
        enum: ["approved" , "rejected"],
        default: "approved"
    },
    isDeleted: {
        type: Boolean,
        required: true,
        default: false
    }

},{
    timestamps:true
}
)
export const Client = model<TClient>("client", clientSchema)