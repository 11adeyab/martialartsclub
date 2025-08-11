let express = require("express");
let fs = require("fs");
let path = require("path"); 

let app = express();

app.use(express.json());

//when client sends a GET request to "localhost:8080/" the server will look for static files in the "client" folder and server them in the response
app.use(express.static(path.resolve(__dirname, "client")));

let bookings = JSON.parse(fs.readFileSync("bookings.json"));
console.log(bookings); 

app.get("/bookings", (req, res) => {
    res.json(bookings);
});

app.post("/bookings", (req, res) => {
    res.json({status: "POST request successful!", data: req.body})
    bookings.push(req.body);
    fs.writeFileSync("bookings.json", JSON.stringify(bookings));

});

app.use((req, res) => {
    res.status(404).send("404 - Page Not Found");
}); 

app.listen(8080);
