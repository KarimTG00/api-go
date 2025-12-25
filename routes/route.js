const express = require("express");
const router = express.Router();
const User = require("../model/users");
const seller = require("../model/vendor");
const ambassador = require("../model/ambassador");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const protect = require("../middlewares/auth");
function calculerAge(dateNaissance) {
  const today = new Date();
  const birthDate = new Date(dateNaissance);

  let age = today.getFullYear() - birthDate.getFullYear();

  const m = today.getMonth() - birthDate.getMonth();

  // Si l’anniversaire n’est pas encore passé cette année
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  return age;
}

// Define your routes here
router.get("/", (req, res) => {
  res.send("Hello World!");
});

// logique pour gérer l'inscription de l'utilisateur

router.post("/inscription", async (req, res) => {
  // Handle inscription logic here
  const { nom, age, telephone, password, choix, activite, adresse } = req.body;
  const saltRounds = 8;
  const hash = await bcrypt.hash(password, saltRounds);
  try {
    const objet = {
      nom: nom,
      age: calculerAge(age),
      telephone: telephone,
      password: hash,
      role: choix,
    };

    const newUser = new User(objet);
    await newUser.save();
    if (newUser.role === "vendeur") {
      const objet = {
        userId: newUser._id,
        nom: newUser.nom,
        activite: activite,
        telephone: newUser.telephone,
        address: adresse,
      };
      const userSeller = new seller(objet);
      await userSeller.save();
      res.status(200).json({ msg: " vendeur sauvegardé" });
      return;
    }
    if (newUser.role === "ambassadeur") {
      const objet = {
        userId: newUser._id,
        nom: newUser.nom,
        telephone: newUser.telephone,
        address: adresse,
        age: newUser.age,
      };
      const newAmbassador = new ambassador(objet);
      await newAmbassador.save();
      res.status(200).json({ msg: " ambassadeur sauvegardé " });
      return;
    }
    res.status(200).json({ msg: " client sauvegardé " });
    // res.status(200).json({ role: newUser.role });
  } catch (error) {
    console.log("Une erreur lors de l'inscription : ", error);
  }
});

// logique pour gerer la connexion a l'app

router.post("/login", async (req, res) => {
  const { telephone, password } = req.body;
  const user = await User.findOne({ telephone: telephone });

  if (!user) {
    res.status(500).json({ msg: "utilisateur introuvable" });
    return;
  }

  const UserPassword = user.password;
  const verify = await bcrypt.compare(password, UserPassword);

  if (!verify) {
    res.status(500).json({ msg: "Mot de passe Incorrect" });
    return;
  }

  try {
    const accessToken = jwt.sign(
      { telephone: telephone, password: password },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    const Userobjet = {
      name: user.nom,
      role: user.role,
      accessToken: accessToken,
    };
    console.log("connexion");
    res.status(200).json(Userobjet);
  } catch (error) {
    console.log(error);
  }
});

router.get("/dashboardSeller", protect, (req, res) => {
  res.status(200).json({ msg: "parfait" });
});

module.exports = router;
