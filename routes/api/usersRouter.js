const { createRouter } = require('../../helpers');
const { users: controllers } = require('../../controllers');
const {
  authorization,
  validateUser: validate,
  upload,
  auditTransactions,
} = require('../../middlewares');

const defaultMiddlewares = [authorization.accessToken];
const usersRouterOptions = [
  {
    method: 'get',
    route: '/current',
    middlewares: [auditTransactions],
    controller: controllers.getCurrentUser,
  },
  {
    method: 'patch',
    route: '/info',
    middlewares: [validate.updateUserInfo],
    controller: controllers.updateUserInfo,
  },
  {
    method: 'patch',
    route: '/avatar',
    middlewares: [upload.single('avatar')],
    controller: controllers.updateUserAvatar,
  },
  {
    method: 'delete',
    route: '/avatar',
    middlewares: null,
    controller: controllers.removeUserAvatar,
  },
];

const usersRouter = createRouter({
  defaultMiddlewares,
  options: usersRouterOptions,
});
usersRouter.setRouter();

module.exports = usersRouter.router;
