import express from "express";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors(
  {
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:3000"
      //add production url
    ],
    credetials : true,
    methods : ["GET","POST"],
    // allowedHeaders:["Content-Type","Authorization"]
  }
));

app.get("/api/message", (req, res) => {
  res.json({
    message: "Hello from backend"
  });
});

const port = 4000;
//bind port for docker (port already allocated)
app.listen(port, "0.0.0.0",() => {
  console.log(`server running on port : ${port}`);
});