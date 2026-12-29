
import express from "express";
import crypto from "node:crypto";
import fs from "node:fs/promises";
// import { type } from "node:os";
// import { stringify } from "qs";
// import { message } from "statuses";

const app = express();
const PORT = 4500;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("ok");
});

async function getNotesFromFile() {
    let data = [];

    try {
        let raw = await fs.readFile("notes.json", "utf8");
        data = JSON.parse(raw) || [];

    } catch (error) {
        if (error.code === "ENOENT") {
            await fs.writeFile("notes.json", "[]");
        } else {
            throw error;
        }
    }

    return data;
}

// create new notes

app.post("/notes", async (req, res) => {
    const { title, subject, description } = req.body || {};

    // Validation

    if (!title?.trim()) {
        return res.status(400).json({
            success: false,
            message: "Title is required",
        });
    }

    if (!subject?.trim()) {
        return res.status(400).json({
            success: false,
            message: "Subject is required",
        });
    }

    if (!description?.trim()) {
        return res.status(400).json({
            success: false,
            message: "Description is required",
        });
    }

    let newNotes = {
        id: crypto.randomUUID(),
        title,
        subject,
        description,
        isCompleted: false,
        createdAt: Date.now(),
    };

    let data = await getNotesFromFile();
    data.push(newNotes);

    await fs.writeFile("notes.json", JSON.stringify(data, null, 2));

    res.status(201).json({
        success: true,
        message: "Notes created successfully",
        data: newNotes,
    });
});

// get all notes

app.get("/notes", async (req, res) => {
    let data = await getNotesFromFile();

    res.status(200).json({
        success: true,
        message: "Notes fetched successfully",
        data,
    });
});

// get note by ID

app.get("/notes/:id", async (req, res) => {
    const { id } = req.params;

    const notes = await getNotesFromFile();
    const note = notes.find((note) => note.id === id);

    if (!note) {
        return res.status(404).json({
            success: false,
            message: "Note not found",
        });
    }

    res.status(200).json({
        success: true,
        message: "Note fetched successfully",
        data: note,
    });
});


app.patch("/notes/:id" ,async(req,res)=>{

    const{id} = req.params;
    const {title,description,subject,isCompleted} = req.body || {};

    const note = await getNotesFromFile();

    const updateNote = note.find((note) => note.id === id);

    if(!updateNote){
      return  res.status(404) .json({
        sucess:false,
        message:"Todo not found.",
      });
    }


       if(title?.trim()){
        updateNote.title = title;

       }

        if(subject?.trim()){
        updateNote.subject = subject;

       }


        if(description?.trim()){
        updateNote.description = description;

       }

        if(typeof isCompleted === "boolean"){
        updateNote.isCompleted= isCompleted;

       }

      await fs.writeFile("notes.json", JSON.stringify(note, null, 2));

       res.status(200).json({
        success:false,
        message:"Note update successfully",
        data:updateNote,
       });

});


  app.delete("/notes/:id", async (req, res) => {

    const { id } = req.params;

    let notes = await getNotesFromFile();

    const deleteNote = notes.find((note) => note.id === id);

    if (!deleteNote) {
        return res.status(404).json({
            success: false,
            message: "Notes is not found",
        });
    }

    notes = notes.filter((note) => note.id !== id);

    await fs.writeFile("notes.json", JSON.stringify(notes, null, 2));

    res.status(200).json({
        success: true,
        message: "Note deleted successfully",
        data: deleteNote,
    });
});
 
app.listen(PORT, () => {
    console.log("server is running on 4500");
});
