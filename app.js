import express from "express";
import "dotenv/config";

const app = express();

const PORT = process.env.PORT || 3000;


app.get("/",(req,res)=>{

    res.status(200).json({message:"Appliction is running"});
})


app.listen(PORT, () => {
  console.log(`Application running on port ${PORT}`);
});
