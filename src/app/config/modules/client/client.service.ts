import { Client } from "./client.model"

const getAllClientsFromDb = async () => {
     const client = await Client.find({ isDeleted: false })
        return client
}

const getSingleClientsFromDb = async (id: string) => {
    const client = await Client.findById(id, { isDeleted: false }).populate("user")
        return client
}

export const ClientServices = {
    getAllClientsFromDb,
    getSingleClientsFromDb
}