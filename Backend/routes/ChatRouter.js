import express from "express";
import ThreadSigma from "../models/Thread.js";
import getOpenAIAPIResponse from "../utils/openai.js";
import ensureAuthenticated from "../middlewares/Auth.js";

const router = express.Router();


//Get All Threads
router.get("/thread", ensureAuthenticated, async(req, res)=> {
    
    try {
        const allThreads = await ThreadSigma.find({userId: req.user._id}).sort({updatedAt: -1});
        //descending order of updatedAt... Most recent data on top
        res.json(allThreads);

    } catch(err) {
        console.log(err);
        res.status(500).json({error: "Failed to fetch threads"});
    }
});

//Get single Thread
router.get("/thread/:threadId", ensureAuthenticated, async (req, res)=> {
    const {threadId} = req.params;

    try {
        const singleThread = await ThreadSigma.findOne({threadId, userId: req.user._id});

        if(!singleThread) {
            return res.status(404).json({error: "Thread not found"});
        }
        res.json(singleThread.messages);

    } catch(err) {
        console.log(err);
        res.status(500).json({error: "Failed to fetch Chat"});
    }
});

//Delete a single Thread
router.delete("/thread/:threadId", ensureAuthenticated, async (req, res)=> {
    const {threadId} = req.params;

    try {
        const deletedThread = await ThreadSigma.findOneAndDelete({threadId, userId: req.user._id});

        if(!deletedThread) {
            return res.status(404).json({error: "Thread could not be deleted!"});
        }
        res.status(200).json({success: "Thread deleted successfully"});

    } catch(err) {
        console.log(err);
        res.status(500).json({error: "Failed to delete thread"});
    }
});

//Chat Route (main)
router.post("/chat", ensureAuthenticated, async(req, res)=> {
    const {threadId, message} = req.body;

    if (!threadId || !message) {
        return res.status(400).json({error: "Missing required field"});
    }

    try {
        let threadIdFound = await ThreadSigma.findOne({threadId, userId: req.user._id});

        if(!threadIdFound) {
            //Thread does not exist, Then create a new thread.
            threadIdFound = new ThreadSigma({
                userId: req.user._id,
                threadId,
                title: message,
                messages: [{role: "user", content: message}]
            });
        } else {
            threadIdFound.messages.push({role: "user", content: message});
        }

        const assistantReply = await getOpenAIAPIResponse(message);

        //Saved AI reply in database
        threadIdFound.messages.push({role: "assistant", content: assistantReply});
        threadIdFound.updatedAt = new Date();
        await threadIdFound.save();

        //Sending reply to frontend
        res.json({reply: assistantReply});

    } catch(err) {
        console.log(err);
        res.status(500).json({error: "Something went wrong"});
    }
});

export default router;