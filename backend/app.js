var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors');
const authMiddleware = require("./middleware/authMiddleware");
const mongoose = require("mongoose");
require("dotenv").config();
const connectDB = require("./config/db");
connectDB();
const eventRoutes = require("./routes/eventRoutes");
const profileRouter = require("./routes/Profile");
const recommendationRoutes = require("./routes/recommendations");
const societyRoutes = require("./routes/societies");


var indexRouter = require('./routes/index');
var authRouter = require('./routes/auth');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(cors());
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
 


app.use('/', indexRouter);
app.use('/api/auth', authRouter);
app.use("/api/events", eventRoutes);
app.use("/api/profile", profileRouter);
app.use("/api/recommendations", recommendationRoutes);
app.use("/api/societies", societyRoutes);


app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
