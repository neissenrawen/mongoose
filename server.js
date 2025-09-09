const express = require("express")
const app = express()
require("dotenv").config()
const mongoose = require("mongoose")
app.use (express.json())
app.use("/api",require("./routers/contactRoutes"))
const Person = require('./models/contactSchema');

mongoose.connect(process.env.MONGO_URI).then(()=>  console.log("database connected")).catch((err)=>console.error(err))

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})

.then(() => {
  console.log('Connecté');
  // Appel de la recherche
  Person.find({ name: 'Alice' }, (err, people) => {
    if (err) {
      console.error('Erreur:', err);
    } else {
      console.log('Résultat:', people);
    }
    mongoose.connection.close();
  });
})
.catch((err) => {
  console.error('Erreur de connexion', err);
});



const PORT = process.env.PORT
app.listen(PORT, ()=> console.log("my server is running on port:",PORT))