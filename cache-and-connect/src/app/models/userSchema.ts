import mongoose, { Document, Schema, Model } from "mongoose";

export interface IUser extends Document {
  username: string;
  password: string;
  email: string
}

const userSchema = new Schema<IUser>({
  username: { type: String, required: true },
  password: { type: String, required: true },
  email: { type: String, required: true, unique: true }
});
// const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>("User", userSchema);
const existingModel = (mongoose.models && (mongoose.models as any)["User"]) as Model<IUser> | undefined;
const User: Model<IUser> = existingModel || mongoose.model<IUser>("User", userSchema);
export default User;