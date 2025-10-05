import express from "express"
import validateRequest from "../../utils/ValidateRequest"
import { AuthValidations } from "./auth.validation"
import { AuthControllers } from "./auth.controller"
import auth from "../../middleWear/auth"
import USER_ROLE from "../../constants/userRole"

const router = express.Router()

router.post(
    '/login',
    validateRequest(AuthValidations.loginValidationSchema),
    AuthControllers.loginUser

 );

 router.post(
    '/change-password',
    auth(USER_ROLE.client, USER_ROLE.admin, USER_ROLE.lawyer),
    validateRequest(AuthValidations.changePasswordValidationSchema),
    AuthControllers.changePassword

 )

 router.post(
   '/refresh-token',
   validateRequest(AuthValidations.refreshTokenValidationSchema),
   AuthControllers.refreshToken

)

router.post(
   '/forget-password',
    validateRequest(AuthValidations.forgetPasswordValidationSchema),
   AuthControllers.forgetPassword
)

router.post(
   '/reset-password',
    validateRequest(AuthValidations.resetPasswordValidationSchema),
   AuthControllers.resetPassword
)

export const AuthRouter = router