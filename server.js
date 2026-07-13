const express = require("express");
const jwt = require("jsonwebtoken");

const app = express();

app.use(express.json());

const SECRET = "123456789";

// Ruta principal
app.get("/", (req, res) => {
    res.json({
        mensaje: "API JWT funcionando correctamente"
    });
});

// Login
app.post("/login", (req, res) => {

    const { usuario, password } = req.body;

    if (usuario === "admin" && password === "1234") {

        const token = jwt.sign(
            {
                usuario
            },
            SECRET,
            {
                expiresIn: "1h"
            }
        );

        return res.json({
            mensaje: "Login Correcto",
            token
        });
    }

    res.status(401).json({
        mensaje: "Credenciales incorrectas"
    });

});

// Middleware

function verificarToken(req, res, next) {

    const bearer = req.headers["authorization"];

    if (!bearer) {

        return res.status(403).json({
            mensaje: "Token requerido"
        });

    }

    const token = bearer.split(" ")[1];

    jwt.verify(token, SECRET, (err, datos) => {

        if (err) {

            return res.status(401).json({
                mensaje: "Token inválido"
            });

        }

        req.usuario = datos;

        next();

    });

}

// Ruta protegida

app.get("/perfil", verificarToken, (req, res) => {

    res.json({

        mensaje: "Bienvenido",

        usuario: req.usuario

    });

});

app.listen(3000, () => {

    console.log("Servidor iniciado en http://localhost:3000");

});