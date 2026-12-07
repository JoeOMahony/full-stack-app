import dotenv from 'dotenv';
import cors from 'cors';
import express from 'express';
import tasksRouter from './api/tasks';
import usersRouter from './api/users';
import aircraftRouter from './api/aircraft';
import authenticate from './authenticate';
import './db';

dotenv.config();

const errHandler = (err, req, res, next) => {
  /* if the error in development then send stack trace to display whole error,
  if it's in production then just send error message  */
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({ code: 400, msg: err.message });
  }
  if (err.name === 'UnauthorizedError') {
    return res.status(401).json({ code: 401, msg: err.message });
  }
  if (process.env.NODE_ENV === 'production') {
    return res.status(500).json({ code: 500, msg: `Something went wrong!` });
  }
  res.status(500).json({ code: 500, msg: `Hey!! You caught the error 👍👍. Here's the details: ${err.stack} ` });
};

const app = express();
const port = process.env.PORT;

// Enable CORS for all requests
app.use(cors());

app.use(express.static('public'));

app.use(express.json());

app.use('/api/tasks', authenticate, tasksRouter);

app.use('/api/users', usersRouter);

app.use('/api/aircraft', authenticate, aircraftRouter);

app.use(errHandler);

app.listen(port, () => {
  console.info(`Server running at ${port}`);
});