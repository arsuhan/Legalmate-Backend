import { Types } from "mongoose"


export interface TClient {
    name: string
    user: Types.ObjectId
    email: string
    address: string
    img?: string
    location?: string
    occupation?: string
    status: "approved" | "rejected"
    isDeleted: boolean
}