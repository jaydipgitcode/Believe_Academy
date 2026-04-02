const express = require("express");
const router = express.Router();

const controller = require("../controllers/admin.controller");

const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

router.post("/subject",auth,role("admin"),controller.addSubject);

router.post("/subsubject",auth,role("admin"),controller.addSubSubject);

router.get("/users",auth,role("admin"),controller.getUsers);

module.exports = router;