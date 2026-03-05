const express = require("express");
const app = express();

app.use(express.json());

const eventoRoutes = require("./routes/eventoRoutes");

app.use("/eventos", eventoRoutes);

app.get("/", (req, res) => {
  res.json({
    mensagem: "API de Notificações",
    rotas: {
      eventos: "/eventos"
    }
  });
});

module.exports = app;