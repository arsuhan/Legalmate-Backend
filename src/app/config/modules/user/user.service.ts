import { User } from "./user.model"
import bcrypt from 'bcrypt'
import httpStaus from "http-status"
import ApiError from "../../utils/AppError"
import { TUser } from "./user.interface"
import config from "../.."
import { Client } from "../client/client.model"
import { Lawyer } from "../lawyer/lawyer.model"


const getAllUserFromDB = async () => {
    const result = await User.find()
    return result
}

const CreateUserIntoDb = async (payload: TUser) => {
    const existingUser = await User.findOne({
        email: payload.email
    })

    if (existingUser) throw new ApiError(httpStaus.CONFLICT, "User already existsring.!")
        // const newHashPassword = await bcrypt.hash(payload.password, Number(config.bcrypt_salt_round))
    const newHashPassword = await bcrypt.hash(payload.password, Number(config.bcrypt_salt_rounds))
        payload.password = newHashPassword

    const result = await User.create(payload)

    const userData = {
        name: payload.name,
        email: payload.email,
        user: result._id
    }

    if (payload.role == "client") {
        await Client.create(userData)

    } else if (payload.role == "lawyer") {
        await Lawyer.create(userData)
    }

    return result
}

export const UserServices = {
    getAllUserFromDB,
    CreateUserIntoDb
}