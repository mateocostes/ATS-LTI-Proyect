import { Schema, model, Document } from 'mongoose';

/**
 * Mongoose document interface — extends the Mongoose Document type
 * so the model can be used with full type safety.
 */
export interface IUserDocument extends Document {
  name: string;
  email: string;
  createdAt: Date;
}

const userSchema = new Schema<IUserDocument>(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Invalid email format'],
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
    versionKey: false,
    // Map _id → id in JSON output so the domain entity matches
    toJSON: {
      virtuals: true,
      transform: (_doc, ret: Record<string, unknown>) => {
        ret.id = String(ret._id);
        delete ret._id;
        return ret;
      },
    },
  },
);

export const UserModel = model<IUserDocument>('User', userSchema);
