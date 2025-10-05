import ApiError from "../../utils/AppError"
import { User } from "../user/user.model"
import { TLoginUser } from "./auth.interface"
import httpStatus from "http-status";
 import bcrypt from "bcrypt"
import { createToken, verifyToken } from "./auth.utils";
import config from "../..";
import { JwtPayload } from "jsonwebtoken";
import sendEmail from "../../utils/SendEmail";


const loginUser = async(payload: TLoginUser) => {
    const user = await User.findOne({ email: payload.email }).select("+password")
    if (!user) {
        throw new ApiError(httpStatus.NOT_FOUND, "User Not Found!")
        
    }
    if (user?.isDeleted) {
        throw new ApiError(httpStatus.UNAUTHORIZED, "User is deleted!")
        
    }
    if (user?.status == "blocked") {
        throw new ApiError(httpStatus.FORBIDDEN, "User is blocked!")
        
    }
    const isPasswordMatched = await bcrypt.compare(payload.password , user.password)

    if (!isPasswordMatched) {
        throw new ApiError(httpStatus.NOT_FOUND, "Password did not match!")
        
    }

    const jwtPayload = {
        userId: user._id.toString(),
        role: user.role
    }

    const accessToken = createToken(
        jwtPayload, config.jwt_access_secret as string, config.jwt_access_expires_in as string
    )

    const refreshToken = createToken(
        jwtPayload, config.jwt_refresh_secret as string, config.jwt_refresh_expires_in as string
    )

    return {
        accessToken,
        refreshToken

    }
}

const changePassword = async ( userData: JwtPayload, payload: {oldPassword: string, newPassword: string}) => {
    const user = await User.findById(userData.userId).select("+password")
    if (!user) {
        throw new ApiError(httpStatus.NOT_FOUND, "User Not Found!")
        
    }
    if (user?.isDeleted) {
        throw new ApiError(httpStatus.UNAUTHORIZED, "User is deleted!")
        
    }
    if (user?.status == "blocked") {
        throw new ApiError(httpStatus.FORBIDDEN, "User is blocked!")
        
    }
    const isPasswordMatched = await bcrypt.compare(payload.oldPassword , user.password)

    if (!isPasswordMatched) {
        throw new ApiError(httpStatus.FORBIDDEN, "Password did not match!")
        
    }

    const newHashPassword = await bcrypt.hash(payload.newPassword, Number(config.bcrypt_salt_rounds))

     await User.findOneAndUpdate(
        {
            _id: userData.userId,
            role: userData.role
        },
        { password: newHashPassword }
    )

    return null
}

// -------------------chat-------------------------

// const refreshToken = async (token: string) => {
//     if (!token) {
//         throw new ApiError(httpStatus.UNAUTHORIZED, "Token not found. Unauthorized user");
//     }

//     let decode;
//     try {
//         decode = verifyToken(token, config.jwt_refresh_secret as string);
//     } catch (err) {
//         throw new ApiError(httpStatus.UNAUTHORIZED, "Could not verify token. Unauthorized user");
//     }

//     const { userId, role } = decode as JwtPayload;

//     const user = await User.findOne({ _id: userId });

//     if (!user) {
//         throw new ApiError(httpStatus.NOT_FOUND, "User not found!");
//     }
//     if (user.isDeleted) {
//         throw new ApiError(httpStatus.NOT_FOUND, "User is deleted!");
//     }
//     if (user.status === 'blocked') { // assuming `status` is a string field like 'active', 'blocked'
//         throw new ApiError(httpStatus.FORBIDDEN, "User is blocked!");
//     }

//     const jwtPayload = {
//         userId: user._id.toString(),
//         role: user.role
//     };

//     const accessToken = createToken(
//         jwtPayload,
//         config.jwt_access_secret as string,
//         config.jwt_access_expires_in as string
//     );

//     return {
//         accessToken
//     };
// };

// -------------------chat end-------------------------


// ---------------------no solved----------------------

const refreshToken = async (token: string) => {
    if (!token) {
                throw new ApiError(httpStatus.UNAUTHORIZED, "Token not found. Unauthorizw user")
            }

            const decode = verifyToken(token, config.jwt_refresh_secret as string)

        if (!decode)
                throw new ApiError(httpStatus.UNAUTHORIZED, "could not verify token. Unauthorizw user");
    
    
            const { userId, role} = decode as JwtPayload
    
            const user = await User.findOne(userId)
    
            if (!user) {
                throw new ApiError(httpStatus.NOT_FOUND, "User not found!");
    
            }
            if (user.isDeleted) {
                throw new ApiError(httpStatus.NOT_FOUND, "User is deleted!");
    
            }
            if (user.status) {
                throw new ApiError(httpStatus.NOT_FOUND, "User is blocked!");
    
            }

            const jwtPayload = {
                userId: user._id.toString(),
                role: user.role
            }
        
            const accessToken = createToken(
                jwtPayload, config.jwt_access_secret as string, config.jwt_access_expires_in as string
            )
             
            return{
                accessToken
            }
  
}

// -------------------no solved end--------------------

const forgetPassword = async (email: string) => {
    const user = await User.findOne({ email })

    if (!user) 
        throw new ApiError(httpStatus.NOT_FOUND, "User not found!");

     if (user.isDeleted) {
            throw new ApiError(httpStatus.NOT_FOUND, "User is deleted!");

        }
        if (user.status == "blocked") {
            throw new ApiError(httpStatus.NOT_FOUND, "User is blocked!");

        }  

        const jwtPayload = {
            userId: user._id.toString(),
            role: user.role
        }
    
        const resetPassToken = createToken(
            jwtPayload, config.jwt_access_secret as string, "10m"
        )

        const resetUILink = `${config.reset_pass_ui_link}?id=${user?._id}&token=${resetPassToken}`
        sendEmail(user?.email, `<p>${resetUILink}</p>`)

}

const resetPassword = async (payload: {id: string, newPassword: string }, token: string) => {
    const user = await User.findById(payload.id)

    if (!user) 
        throw new ApiError(httpStatus.NOT_FOUND, "User not found!");

     if (user.isDeleted) {
            throw new ApiError(httpStatus.NOT_FOUND, "User is deleted!");

        }
        if (user.status == "blocked") {
            throw new ApiError(httpStatus.NOT_FOUND, "User is blocked!");

        }  

        const decoded = verifyToken(token, config.jwt_access_secret as string) as JwtPayload
        if(payload.id !== decoded.userId){
            throw new ApiError(httpStatus.FORBIDDEN, "Forbidden access.!")
        }

        const newHashPass =await bcrypt.hash(payload?.newPassword, Number(config.bcrypt_salt_rounds))
        await User.findOneAndUpdate({
            _id: decoded.userId,
            role: decoded.role
        },
            {
                password: newHashPass
            }
)

}

export const AuthServices = {
    loginUser,
    changePassword,
    refreshToken,
    forgetPassword,
    resetPassword
    
} 