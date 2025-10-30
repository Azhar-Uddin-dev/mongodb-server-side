const express = require('express')
const app = express()
const { MongoClient, ServerApiVersion } = require('mongodb');
const cors = require('cors');
const port = process.env.PORT || 3000

//rlvhck6fAULiGSmP
//userDB

const uri = "mongodb+srv://userDB:rlvhck6fAULiGSmP@cluster0.pq9xytf.mongodb.net/?appName=Cluster0";
  
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});


async function run() {
  try {
   
    await client.connect();
const users = client.db("userDB")
const userCollection = users.collection("users");

    // api cannect kora 
    app.post('/users',  async (req, res) => {
        const newUser = req.body;
        console.log(' new user info', newUser);
        const result = await userCollection.insertOne(newUser);
        res.send(result);
    });
    
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    
    // await client.close();
  }
}
run().catch(console.dir);


app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('simple server is running')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
