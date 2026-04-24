import { Router } from "express";
import { deleteItem, getAllItems, saveItem, updateItem } from "../controller/ItemController";

const router = Router();

router.post("/save", saveItem);
router.get("/all", getAllItems);
router.put("/update/:id", updateItem);
router.delete("/delete/:id", deleteItem);

export default router;