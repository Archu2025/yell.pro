const mongoose = require('mongoose');
const PromptSchema = new mongoose.Schema({
  title: String,
  content: String,
  project: {type: mongoose.Schema.Types.ObjectId, ref:'Project'},
}, {timestamps:true});
module.exports = mongoose.model('Prompt', PromptSchema);
