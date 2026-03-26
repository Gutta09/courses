import { model, models, Schema } from 'mongoose';

const SyllabusSchema = new Schema(
  {
    userId: { type: String, required: true, index: true },
    institutionName: { type: String, required: true },
    courseCode: { type: String, default: null },
    semester: { type: String, default: null },
    syllabusContent: { type: String, required: true },
    uploadedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const Syllabus = models.Syllabus || model('Syllabus', SyllabusSchema);

export default Syllabus;
