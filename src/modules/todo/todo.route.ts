import { Router } from "express"
import client from "../../config/mongdb.js"
import { ObjectId } from "mongodb"


export const todoRouter = Router ()

todoRouter.get('/all-todo', async(req, res) => {
        const db = await client.db ('todo')
        const collection = await db.collection ('todo')
     const todos = await collection.find ({}).toArray ()
     res.json (todos)
})

todoRouter.post ("/create-todo",async (req,res)=> {

     const data = req.body
        const db = await client.db ('todo')
        const collection = await db.collection ('todo')
      const createdData = await  collection.insertOne (data);
      console.log(createdData);

     res.json ({

         name: "Baler api"
     })
})

todoRouter.post ("/delete-todo/:id", async(req,res) => {
       const todoId = req.params?.id
          const db = await client.db ('todo')
         const collection = await db.collection ('todo')
         const result = await  collection.deleteOne ({_id:new ObjectId (todoId)})
    
      res.json ({

           message:"Delete has been successfuly",
          
          
      })
})

todoRouter.post ("/text-quary-prams", (req,res) => {

     const quary_params = req.query 

     console.log(quary_params);
     res.json ({

         message:"successfully",
         quary: quary_params
     })
})




todoRouter.post("/update-todo/:id", async (req, res) => {

  const todoId = req.params.id;
  const updatedData = req.body;

  const db = client.db('todo');
  const collection = db.collection('todo');

  const updatedTodo = await collection.updateOne(
    { _id: new ObjectId(todoId) },
    { $set: updatedData }
  );

  res.json({
    message: "Todo updated successfully",
    result: updatedTodo
  });

});