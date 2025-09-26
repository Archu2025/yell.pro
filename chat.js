const express = require('express');
const router = express.Router();
const fetch = require('node-fetch');
const auth = require('../middleware/auth');
const Project = require('../models/Project');
const Message = require('../models/Message');

router.post('/:projectId', auth, async (req,res)=>{
  const {message} = req.body;
  try{
    const project = await Project.findById(req.params.projectId);
    if(!project) return res.status(404).json({message:'Project not found'});
    // store user message
    await Message.create({project:project._id, role:'user', content:message});
    // call OpenAI Responses API (basic example)
    const apiKey = process.env.OPENAI_API_KEY;
    if(!apiKey) return res.status(500).json({message:'OPENAI_API_KEY not set in server'});
    const payload = {
      model: "gpt-4o-mini", // change as needed
      input: message
    };
    const resp = await fetch('https://api.openai.com/v1/responses', {
      method:'POST',
      headers:{
        'Content-Type':'application/json',
        'Authorization':'Bearer ' + apiKey
      },
      body: JSON.stringify(payload)
    });
    if(!resp.ok){
      const text = await resp.text();
      return res.status(500).json({message:'LLM error', detail:text});
    }
    const data = await resp.json();
    const assistantText = (data.output?.[0]?.content?.[0]?.text) || data.output?.[0]?.content || JSON.stringify(data);
    await Message.create({project:project._id, role:'assistant', content:assistantText});
    res.json({assistant: assistantText, raw: data});
  }catch(err){ console.error(err); res.status(500).json({message:'Server error', err: String(err)}); }
});

module.exports = router;
