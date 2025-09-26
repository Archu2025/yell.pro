const mongoose = require('mongoose');
const MessageSchema = new mongoose.Schema({
  project: {type: mongoose.Schema.Types.ObjectId, ref:'Project'},
  role: String, // user or assistant
  content: String,
}, {timestamps:true});
module.exports = mongoose.model('Message', MessageSchema);
