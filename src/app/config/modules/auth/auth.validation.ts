import { z } from "zod";


const loginValidationSchema = z.object({
    body: z.object({
        email: z.string({ required_error: "Email is required" }).email(),
        password: z.string({ required_error: "Password is required" })
    })
})

const changePasswordValidationSchema = z.object({
    body: z.object({
        oldPassword: z.string({ required_error: " Old Password is required" }), 
        newPassword: z.string({ required_error: "New Password is required" })
    })
})

const refreshTokenValidationSchema = z.object({
    cookies: z.object({
        refreshToken: z.string({ required_error: "New refresh Password is required" })
    })
})

const forgetPasswordValidationSchema = z.object({
    body: z.object({
        email: z.string({ required_error: "New refresh Password is required" }).email()
    })
})

const resetPasswordValidationSchema = z.object({
    body: z.object({
        _id: z.string({ required_error: "Id is required" }),
        nwePassword: z.string({ required_error: "New rset Password is required" })
    })
})

export const AuthValidations = {
    loginValidationSchema,
    changePasswordValidationSchema,
    refreshTokenValidationSchema,
    forgetPasswordValidationSchema,
    resetPasswordValidationSchema    
}