const express = require("express");
const { createAdmin, getAllAdmins } = require("../apis-function/admin-functions");
const router = express.Router();

router.post("/adminSignup", createAdmin);
router.get("/getAdmins", getAllAdmins);

module.exports = router;