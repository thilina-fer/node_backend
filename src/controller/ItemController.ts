import { Request,Response } from "express";

export const saveItem = (req: Request, res: Response) => {
    res.send("Item saved successfully");
}

export const getAllItems = (req: Request, res: Response) => {
    res.send("All items retrieved successfully");
}

export const updateItem = (req: Request, res: Response) => {
    res.send("Item updated successfully");
}

export const deleteItem = (req: Request, res: Response) => {
    res.send("Item deleted successfully");
}