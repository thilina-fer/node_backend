import { Router } from "express";
import { getAllCustomer, saveCustomer } from "../controller/CustomerController";

const router = Router();

router.post("/save", saveCustomer);
router.get("/getAll", getAllCustomer);

export default router;