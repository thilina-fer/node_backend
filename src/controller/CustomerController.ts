import { Request,Response } from "express";

export const saveCustomer = (req: Request, res: Response) => {
    res.send("Customer saved successfully");
}

export const getAllCustomer = (req: Request, res: Response) => {
    res.send("All customers retrieved successfully");
}