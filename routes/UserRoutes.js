const express = require("express");
const {
  RegisterNewUser,
  GetAllUser,
  GetSingleUser,
  UpdateSingleUser,
  DeleteSingleUser,
  Login,
} = require("../controllers/UserController");

const router = express.Router();
router.post("/", RegisterNewUser);
router.get("/", GetAllUser);
router.get("/:id", GetSingleUser);
router.put("/:id", UpdateSingleUser);
router.delete("/:id", DeleteSingleUser);
router.post("/Login", Login);

module.exports = router;
