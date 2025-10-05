import { Router } from "express";
import { UserRoutes } from "../modules/user/user.route";
import { ClientRouter } from "../modules/client/client.route";
import { AuthRouter } from "../modules/auth/auth.route";
import { LawyerRouter } from "../modules/lawyer/lawyer.route";



const router = Router()

const moduleRoutes = [
    {
        path: "/auth",
        route: AuthRouter
    },
    {
        path: "/users",
        route: UserRoutes
    },
    {
        path: "/clients",
        route: ClientRouter
    },
    {
        path: "/lawyers",
        route: LawyerRouter
    }
]
moduleRoutes.forEach(route => router.use(route.path, route.route))

export default router