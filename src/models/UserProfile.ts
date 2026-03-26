import { model, models, Schema } from 'mongoose';

const UserProfileSchema = new Schema(
  {
    userId: { type: String, required: true, unique: true, index: true },
    preferredLanguages: { type: [String], default: [] },
    preferredTopics: { type: [String], default: [] },
    trackPreference: { type: String, enum: ['beginner', 'advanced'], default: 'beginner' },
    institution: { type: String, default: null },
    bio: { type: String, default: null },
    phone: { type: String, default: null },
    location: { type: String, default: null },
    graduation_year: { type: String, default: null },
    major: { type: String, default: null },
  },
  { timestamps: true }
);

const UserProfile = models.UserProfile || model('UserProfile', UserProfileSchema);

export default UserProfile;
