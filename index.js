const express = require("express");
const app = express();
app.use(express.json());

let contacts = [];
let id = 1;

app.get("/contacts", (req, res) => {
  res.json(contacts);
});

app.post("/contacts", (req, res) => {
  const contact = { id: id++, ...req.body };
  contacts.push(contact);
  res.status(201).json(contact);
});

app.put("/contacts/:id", (req, res) => {
  const contactId = parseInt(req.params.id);
  const index = contacts.findIndex(c => c.id === contactId);
  if (index > -1) {
    contacts[index] = { id: contactId, ...req.body };
    res.json(contacts[index]);
  } else {
    res.status(404).json({ error: "Contact not found" });
  }
});

app.delete("/contacts/:id", (req, res) => {
  const contactId = parseInt(req.params.id);
  contacts = contacts.filter(c => c.id !== contactId);
  res.status(204).end();
});

app.listen(3000, () => console.log("Server running on port 3000"));