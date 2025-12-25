const jwt = require("jsonwebtoken");
const user = require("../model/users");

const protect = async (req, res, next) => {
  try {
    let token; // intialisation du token
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      try {
        token = req.headers.authorization.split(" ")[1]; // on recupere le token stocké dans le localStorage
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await user
          .findOne({ telphone: decoded.telephone })
          .select("-password"); // on recupére les information de l'utilisateur sauf sont password

        console.log("utilisateur identifié");
        next();
      } catch (error) {
        const token = req.headers.authorization.split(" ")[1]; // on recupére les elements du token
        res.status(401).json({ msg: error.message });
      }
    }

    if (!token) {
      res.status(401).json({ msg: "not authorized , no token" });
    }
  } catch (error) {
    console.log(error);
    res.status(401).json({ msg: error.message });
  }
};

module.exports = protect;
