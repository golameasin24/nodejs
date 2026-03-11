import { MongoClient, ServerApiVersion } from "mongodb";
const uri = "mongodb+srv://golameasin24:golameasin11051998@cluster0.gfruy8m.mongodb.net/todo?appName=Cluster0";
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});
export default client;
//# sourceMappingURL=mongdb.js.map