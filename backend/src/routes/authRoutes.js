import express from "express"


// create router
const router = express.Router();

router.post("/register", (req,res) => {
  return res.json({"succcess":"user registered"})
});


router.post("/login", (req,res) => {
  return res.json({"succcess":"user logged in"})
});

export default router;