import app from "./app.js";
import client from "./config/mongdb.js";
const port = 4000;
const bootstrap = async () => {
    const connect = await client.connect();
    console.log("mongodb connected");
    //    const db = await client.db ('todo')
    //    const collection = await db.collection ('todo')
    //    collection.insertOne ({
    //       todo: "this is our frist todo"
    //    })
    app.listen(port, () => {
        console.log(`Example app listening on port ${port}`);
    });
};
bootstrap();
//# sourceMappingURL=server.js.map