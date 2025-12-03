const express = require("express")
const MongoClient = require("mongodb").MongoClient;
const ObjectId = require("mongodb").ObjectId;

const url = "mongodb://127.0.0.1:27017/";
const mongoClient = new MongoClient(url);

const app = express()
app.use(express.static("public"));
app.use(express.json());


(async () => {
    try {
        await mongoClient.connect();
        const db = mongoClient.db("article_app");
        app.locals.collection = db.collection("articles");
        app.listen(3000);
        console.log("Listening...");
    }catch(err){
        return console.log(err);
    }
})();

app.get("/api/articles", async(req, res) => {
    const collection = req.app.locals.collection;
    try{
        const documents = await collection.find({}).toArray();
        res.send(documents);
    }catch(err){
        console.log(err);
        res.sendStatus(500);
    }
});

app.get("/api/search/:name", async(req, res) => {
    const collection = req.app.locals.collection;
    try{
        //const name = new ObjectId(req.params.name);
        const documents = await collection.find({$text: {$search: req.params.name}}).toArray();
        if(documents) res.send(documents);
        else res.sendStatus(404);
    }catch(err){
        console.log(err);
        res.sendStatus(500);
    }
});

app.post("/api/:target", async(req, res) =>{
    if (!req.body) return res.sendStatus(400);

    const document = req.body;
    const target = req.params.target;
    const collection = req.app.locals.collection;
    
    try{
        await collection.insertOne(document);
        res.send(document);
    }catch(err){
        console.log(err);
        res.sendStatus(500);
    }
});

app.delete("/api/:target/:id", async(req, res) => {
    const target = req.params.target;
    const collection = req.app.locals.collections[target];
    try{
        const id = new ObjectId(req.params.id);
        const document = await collection.findOneAndDelete({_id: id});
        if(document) res.send(document);
        else res.sendStatus(404);
    }catch(err){
        console.log(err);
        res.sendStatus(500);
    }
});

app.put("/api/:target", async(req, res) =>{
    if (!req.body) return res.sendStatus(400);

    const target = req.params.target;
    const collection = req.app.locals.collections[target];
    
    try{
        const id = new ObjectId(req.body.id);
        const { id: _, ...newFields} = req.body;
        const document = await collection.findOneAndUpdate({_id:id}, {$set : newFields}, {returnDocument: "after"});
        if(document) res.send(document);
        else res.sendStatus(404);
    }catch(err){
        console.log(err);
        res.sendStatus(500);
    }
});

process.on("SIGINT", async() => {
    await mongoClient.close();
    console.log("Exiting...");
    process.exit();
});