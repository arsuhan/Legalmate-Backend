import { catchAsync } from "../../utils/CatchAsync"
import sendResponse from "../../utils/SendResponse"
import httpStatus from "http-status"
import { ClientServices } from "./client.service"
import { Request, Response } from "express"


const getAllClients = catchAsync(async (req: Request, res: Response) => { 
            
            const result = await ClientServices.getAllClientsFromDb()
            sendResponse(res, {
                statusacode: httpStatus.OK,
                success: true,
                message: "All client fetched",
                 data: result
            })
            
})


const getSingleClient = catchAsync(async(req, res) => { 
            
    const result = await ClientServices.getSingleClientsFromDb(req.params.id)
    sendResponse(res, {
        statusacode: httpStatus.OK,
        success: true,
        message: "All client fetched",
         data: result
    })
    
})

export const ClientController = {
    getAllClients,
    getSingleClient
}