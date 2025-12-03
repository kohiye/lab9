const MongoClient = require("mongodb").MongoClient;
const ObjectId = require("mongodb").ObjectId;

const url = "mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000";
const mongoClient = new MongoClient(url);

const articles = [
    {
        name: "Anti-mass spectrometer efficacy assesment.",
        authors: [
            "John Glenn",
            "Gordon Freeman"
        ],
        publishing_date: new Date("04.13.2023"),
        tags: [
            "Quantum Physics",
            "Physics",
        ],
        comments: [
            {
                name: "Grisha",
                text: "Great article!",
                rating: 10
            },
            {
                name: "Tolja",
                text: "Alright article.",
                rating: 7
            },
        ]
    },
    {
        name: "Comparison of different instruction sets.",
        authors: [
            "John Glenn",
            "Fred Gibbler"
        ],
        publishing_date: new Date("04.27.2024"),
        tags: [
            "IT",
        ],
        comments: [
            {
                name: "cpuguy101",
                text: "Cool",
                rating: 9
            },
        ]
    },
    {
        name: "Spectral analysis of nearby stars.",
        authors: [
            "Greg Thompson",
        ],
        publishing_date: new Date("10.25.2018"),
        tags: [
            "Physics",
            "Stars"
        ],
        comments: [
            {
                name: "Grisha",
                text: "Love it!",
                rating: 10
            },
            {
                name: "Munion",
                text: "Hate it!",
                rating: 1
            },
            {
                name: "talahasygibbler",
                text: "Nett.",
                rating: 9
            },
        ]
    },
    {
        name: "Physics paper metaanalysis",
        authors: [
            "Peter Munion",
            "Tang Li",
            "Xi Yang"
        ],
        publishing_date: new Date("02.09.2022"),
        tags: [
            "Metaanalysis",
            "Physics",
        ],
        comments: [
            {
                name: "Julja",
                text: "Nice",
                rating: 9
            },
            {
                name: "Svetlana G.",
                text: "Boring",
                rating: 5
            },
        ]
    },
    {
        name: "Scheduled Chaos",
        authors: [
            "Petr Martynenko",
        ],
        publishing_date: new Date("01.12.2024"),
        tags: [
            "Math",
        ],
        comments: [
            {
                name: "Grisha",
                text: "Interesting, but confusing.",
                rating: 6
            },
        ]
    },
];

(async () => {
    try {
        await mongoClient.connect();
        mongoClient.db("article_app").dropDatabase();
        collection  = mongoClient.db("article_app").collection("articles");
        results = await collection.insertMany(articles);
        console.log(results);
    }catch(err){
        return console.log(err);
    }finally{
        await mongoClient.close();
    }
})();
