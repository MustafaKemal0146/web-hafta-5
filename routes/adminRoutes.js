const express = require("express");
const { getOverview, getTables, getSchema } = require("../controllers/adminController");

const router = express.Router();

router.get("/overview", getOverview);
router.get("/tables", getTables);
router.get("/schema", getSchema);

module.exports = router;
