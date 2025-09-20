const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/auth');

const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/sessionAuth', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})

// Session setup
app.use(
    session({
        secret: 'mysecretkey',
        resave: false,
        saveUninitialized: false,
        store: MongoStore.create({ mongoUrl: 'mongodb://localhost:27017/sessionAuth' }),
        cookie: { 
            httpOnly: true,
            secure: false, // Change to true if using HTTPS
            maxAge: 1000 * 60 * 60 // 1 hour
        }
    })
);

//Routes
app.use('/auth', authRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});