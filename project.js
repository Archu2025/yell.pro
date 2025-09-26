const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Project = require('../models/Project');
const Prompt = require('../models/Prompt');

router.post('/', auth, async (req,res)=>{
  const {name,description} = req.body;
  try{
    const project = new Project({name,description,owner:req.user.id});
    await project.save();
    res.json(project);
  }catch(err){ res.status(500).json({message:'Server error'}); }
});

router.get('/', auth, async (req,res)=>{
  try{
    const projects = await Project.find({owner:req.user.id}).populate('prompts');
    res.json(projects);
  }catch(err){ res.status(500).json({message:'Server error'}); }
});

router.post('/:projectId/prompts', auth, async (req,res)=>{
  const {title,content} = req.body;
  try{
    const prompt = new Prompt({title,content,project:req.params.projectId});
    await prompt.save();
    await Project.findByIdAndUpdate(req.params.projectId, {$push:{prompts:prompt._id}});
    res.json(prompt);
  }catch(err){ res.status(500).json({message:'Server error'}); }
});

module.exports = router;
