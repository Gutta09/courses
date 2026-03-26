import { model, models, Schema } from 'mongoose';

const UserProgressSchema = new Schema(
  {
    userId: { type: String, required: true, index: true },
    lessonId: { type: String, required: true, index: true },
    completionStatus: {
      type: String,
      enum: ['not_started', 'in_progress', 'completed'],
      default: 'in_progress',
    },
    quizScore: { type: Number, default: null },
  },
  { timestamps: true }
);

UserProgressSchema.index({ userId: 1, lessonId: 1 }, { unique: true });

const UserProgress = models.UserProgress || model('UserProgress', UserProgressSchema);

export default UserProgress;
