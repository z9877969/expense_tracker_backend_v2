const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swager.json');
const {
  authRouter,
  usersRouter,
  categoriesRouter,
  transactionsRouter,
} = require('./routes/api');

const app = express();

const loggerFormat = app.get('env') === 'development' ? 'dev' : 'short';

app.use(morgan(loggerFormat));
app.use((req, res, next) => {
  const origin = req.headers.origin;

  if (origin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }

  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader(
    'Access-Control-Allow-Methods',
    'GET, POST, PUT, PATCH, DELETE, OPTIONS'
  );
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );
  next();
});

app.use(
  cors({
    origin: function (origin, cb) {
      cb(null, true);
    },
  })
);
// app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.use('/auth', authRouter);
app.use('/users', usersRouter);
app.use('/categories', categoriesRouter);
app.use('/transactions', transactionsRouter);
// app.use("/test/", require("./testRouter")); // for start testRouter

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use((req, res, next) => {
  res.status(404).json({ message: 'Route not found' });
});

app.use((err, req, res, next) => {
  const { message = 'Server error', status = 500 } = err;
  res.status(status).json({ message });
});

module.exports = app;
