//   npm init -y
// npm i express
// create server.js

const express  = require('express');
const app = express();

// used to parse req.body in express -> PUT or POST
const bodyParser = require('body-parser');
//specially parse JSON data & add it to the request.Body object
app.use(bodyParser.json());

app.listen(3000, () => {
    console.log("Server Started at Port no.  3000");
})

app.get('/', (req,res) => {
    res.send(" Hello ji kaise ho sare");
})

app.post('/api/cars', (request, response) => {
    const {name, brand} = request.body;
    console.log(name);
    console.log(brand);
    response.send("Car Submitted Successfully")
})

//npm i mongoose
const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/myDatabase')
.then(async () => {
    console.log("Connection Successful");

    const userSchema = new mongoose.Schema({
        name: String
    });

    const User = mongoose.model('User', userSchema);

    await User.create({ name: "ManjeetRajak" });
    console.log("Document inserted");
})
.catch((error) => {
    console.error("MongoDB error:", error.message);
});
