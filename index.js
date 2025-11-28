const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;
const { MongoClient, ServerApiVersion } = require('mongodb');

// midelware
app.use(express.json());
app.use(cors());

// user:zafshiftdb
// password:ZXLgjo8YGDViJagv
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cruduser.c6e8c0q.mongodb.net/?appName=Cruduser`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});
async function run() {
  try {
    await client.connect();

    await client.db('admin').command({ ping: 1 });
    console.log('Pinged your deployment. You successfully connected to MongoDB!');
  } finally {
    await client.close();
  }
}
run().catch(console.dir);

app.get('/', (req, res) => {
  res.send('Zap Shift Server Site!');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
