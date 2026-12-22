import express from "express";

const server = express();

// middleware


server.use(express.json());

// tmp shoes data

let shoes = [

    {
        id:1,
        name:"Nike",
        price:5000,

    },


     {

        id:2,
        name:"sport",
        price:5000,
        
    },

     {

        id:3,
        name:"formal",
        price:5000,
        
    },
];



server.get("/shoes",(req,res)=>{

    res.status(200).json(shoes);
});


//  Get - single shoes

 server.get("/shoes/:id",(req,res)=>{

    const shoe = shoes.find(s=> s.id == Number(req.params.id));

    if(!shoe){

        return res.status(404).json({message:"Shoe not found"});
    }

     res.json(shoe);

   
 });



// post method hai add new shoes

server.post("/shoes",(req,res)=>{
    const newShoe = {
      
        id:Date.now(),
        name:req.body.name,
        price:req.body.price
    };

    shoes.push(newShoe);

    res.status(201).json(newShoe);
});


 //put - update complte shoe


 server.put("/shoes/:id",(req,res)=>{
    const shoe = shoes.find(s=> s.id == Number(req.params.id));

    if(!shoe){

        return res.status(404).json({message:"shoe not found"});
    }

    shoe.name = req.body.name;
    shoe.price = req.body.price;

 });



 //patch-field update specific record ko


 server.patch("/shoes/:id",(req,res)=>{

    const shoe = shoe.find(s=> s.id === Number(req.params.id));


    if(!shoe){

        return res.status(404).json({message:"shoe not found"});
    }

     Object.assign(shoe,req.body);
     res.json(shoe);
 });


 server.delete("/shoes/:id",(req,res)=>{
    const id = Number(req.params.id);

    const shoeExists =shoes.some(s=> s.id == id);

    if(!shoeExists){

        return res.status(404).json({message:"shoe not found"});
    }

    shoes = shoes.filter(s=>s.id !== id);
    res.json({message:"Shoes deleted successfully"});
 });

 server.listen(4000, () => {
    console.log("Server running on port 4000");
});

