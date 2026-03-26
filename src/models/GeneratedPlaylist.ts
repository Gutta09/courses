import { model, models, Schema } from 'mongoose';

const GeneratedPlaylistSchema = new Schema(
  {
    userId: { type: String, required: true, index: true },
    syllabusId: { type: String, required: true, index: true },
    playlistStructure: { type: Schema.Types.Mixed, required: true },
    videoList: { type: Schema.Types.Mixed, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const GeneratedPlaylist =
  models.GeneratedPlaylist || model('GeneratedPlaylist', GeneratedPlaylistSchema);

export default GeneratedPlaylist;
