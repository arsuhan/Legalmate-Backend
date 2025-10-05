import { JwtPayload } from "jsonwebtoken";
import config from "..";
import { verifyToken } from "../modules/auth/auth.utils";
import { TUserRole } from "../modules/user/user.interface";
import { User } from "../modules/user/user.model";
import ApiError from "../utils/AppError";
import { catchAsync } from "../utils/CatchAsync"
import httpStatus from "http-status";



const auth = (...requireRoles: TUserRole [] ) => {
    return catchAsync(async (req, res, next) => {
        const token = req.headers.authorization

        if (!token) {
            throw new ApiError(httpStatus.UNAUTHORIZED, "Token not found. Unauthorizw user")

            
        }
        let decode
        try {
            decode = verifyToken(token, config.jwt_access_secret as string)
        } catch (error) {
                throw new ApiError(httpStatus.UNAUTHORIZED, "could not verify token. Unauthorizw user");
                
        }

        const { userId, role} = decode as JwtPayload

        const user = await User.findOne(userId)

        if (!user) {
            throw new ApiError(httpStatus.NOT_FOUND, "User not found!");

        }
        if (user.isDeleted) {
            throw new ApiError(httpStatus.NOT_FOUND, "User is deleted!");

        }
        if (user.status == "blocked") {
            throw new ApiError(httpStatus.NOT_FOUND, "User is blocked!");

        }

        if (requireRoles && !requireRoles.includes(role)) {
            throw new ApiError(httpStatus.UNAUTHORIZED, "Role misematched.Unautorized user!");

        }

        req.user = decode as JwtPayload
        next()
    })
}

export default auth