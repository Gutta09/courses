import { model, models, Schema } from 'mongoose';

const ProgressEventSchema = new Schema(
  {
    userId: { type: String, required: true, index: true },
    lessonId: { type: String, default: null, index: true },
    eventType: { type: String, required: true },
    metadata: { type: Schema.Types.Mixed, default: null },
  },
  { timestamps: true }
);

ProgressEventSchema.index({ userId: 1, createdAt: 1 });

const ProgressEvent = models.ProgressEvent || model('ProgressEvent', ProgressEventSchema);

export default ProgressEvent;
