const { createRouter } = require("../../helpers");
const { auth: controllers } = require("../../controllers");
const {
  validateAuth: validate,
  authorization,
} = require("../../middlewares");

const authRouterOptions = [
  {
    method: "post",
    route: "/register",
    middlewares: [validate.registerUser],
    controller: controllers.registerUser,
  },
  {
    method: "post",
    route: "/login",
    middlewares: [validate.loginUser],
    controller: controllers.loginUser,
  },
  {
    method: "post",
    route: "/logout",
    middlewares: [authorization.accessToken],
    controller: controllers.logoutUser,
  },
  {
    method: "get",
    route: "/session",
    middlewares: null,
    controller: controllers.refreshSession,
  },
];

const authRouter = createRouter({
  options: authRouterOptions,
});

authRouter.setRouter();

module.exports = authRouter.router;
