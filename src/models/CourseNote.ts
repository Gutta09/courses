import { model, models, Schema } from 'mongoose';

const CourseNoteSchema = new Schema(
  {
    userId: { type: String, required: true, index: true },
    videoUrl: { type: String, required: true, index: true },
    topic: { type: String, required: true },
    content: { type: String, required: true },
    timestamp: { type: Number, default: null },
  },
  { timestamps: true }
);

CourseNoteSchema.index({ userId: 1, videoUrl: 1, createdAt: -1 });

const CourseNote = models.CourseNote || model('CourseNote', CourseNoteSchema);

export default CourseNote;
