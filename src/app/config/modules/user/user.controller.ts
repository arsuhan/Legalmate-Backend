import { Request, Response } from "express"
import { UserServices } from "./user.service"
import { catchAsync } from "../../utils/CatchAsync"
import sendResponse from "../../utils/SendResponse"
import httpStatus from "http-status"



const getAllUsers = catchAsync(async(req, res, next) => { 
            
            const result = await UserServices.getAllUserFromDB()
            sendResponse(res, {
                statusacode: httpStatus.OK,
                success: true,
                message: "User data retived successed",
                 data: result
            })
            
})

const createAUser = catchAsync(async(req, res, next) => {
    const result = await UserServices.CreateUserIntoDb(req.body)
    sendResponse(res, {
        statusacode: httpStatus.OK,
        success: true,
        message: "User created successed",
        data: result
    })
})

export const UserControllers = {
    getAllUsers,
    createAUser
}