import {Router} from "express";
import {
    forgotPasswordHandler,
    loginHandler,
    logoutHandler,
    refreshHandler,
    registerHandler,
    resetHandler
} from "../controllers/auth.controller.js";

const authRouter = Router();

authRouter.post('/register',
    registerHandler
);

authRouter.post('/login',
    loginHandler)

authRouter.post('/refresh', refreshHandler)

authRouter.post('/logout',
    logoutHandler
);

authRouter.post('/password/forgot',
    forgotPasswordHandler
);

authRouter.post('/password-reset/:userId/:token',
    resetHandler
);
export default authRouter;