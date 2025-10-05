import { Response } from "express"


type TResponse<T> = {
    statusacode: number
    success: boolean
    message: string
    data: T
}

const sendResponse = <T>(res: Response, data: TResponse<T> ) => {
    res.status(data?.statusacode).json({
        success: data?.success,
        message: data?.message,
        data: data?.data
    })
}
export default sendResponse