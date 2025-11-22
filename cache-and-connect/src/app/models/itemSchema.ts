"use server";

import mongoose, { Schema, Model } from "mongoose";

export type ItemType = {
    /* id: string; */
    title: string;
    date: string;
    description: string;
    x: string;
    y: string;
    username: string
};

export type ItemDoc = mongoose.HydratedDocument<ItemType>;

const itemSchema = new Schema<ItemType>(
  {
    /* id: { type: String, required: true }, */
    title: { type: String, required: true },
    date: {type: String, required: true},
    description: {type: String, required: true},
    x: {type: String, required: true},
    y: {type: String, required: true},
    username: {type: String, required: true}
  },
  { timestamps: true }
);

export const Item: Model<ItemType> =
  (mongoose.models.Item as Model<ItemType>) ||
  mongoose.model<ItemType>("Item", itemSchema);

export default Item;