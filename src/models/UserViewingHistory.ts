import { model, models, Schema } from 'mongoose';

const UserViewingHistorySchema = new Schema(
  {
    userId: { type: String, required: true, index: true },
    lessonId: { type: String, default: null, index: true },
    videoUrl: { type: String, required: true, index: true },
    watchDurationSeconds: { type: Number, default: null },
  },
  { timestamps: true }
);

UserViewingHistorySchema.index({ userId: 1, createdAt: -1 });

const UserViewingHistory =
  models.UserViewingHistory || model('UserViewingHistory', UserViewingHistorySchema);

export default UserViewingHistory;
