import express from "express";
import {
  addCustomer,
  getCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer
} from "../controllers/customerController.js";

const router = express.Router();

router.post("/", addCustomer);            // ADD
router.get("/", getCustomers);            // VIEW ALL
router.get("/:id", getCustomerById);      // VIEW ONE
router.put("/:id", updateCustomer);       // UPDATE
router.delete("/:id", deleteCustomer);    // DELETE

export default router;
