const http = require("http");
const mongodb = require("mongodb")

let db 
const connectionString = "mongodb+srv://khurshidbekprogrammer72_db_user:z8HbxNaglMsP3Ria@cluster0.h34m5z8.mongodb.net/"


    mongodb.connect(connectionString,
    {
        useNewUrlParser: true,
        useUnifiedTopology: true,
}, (err, client) => {
    if(err) console.log("Error on connection to mongoDB", err)
        else{
                console.log("Connected succesfully to mongodb");
                module.exports = client
                // console.log(client);
                const app = require("./app")
                const server = http.createServer(app);
                let PORT = 3000;
                server.listen(PORT, function() {
                console.log(`Server is running on port ${PORT}, http://localhost:${PORT}`);
});
    }
});

