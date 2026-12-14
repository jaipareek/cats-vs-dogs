
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send(`
        <html>
        <head>
            <title>Cats vs Dogs</title>
            <style>
                body {
                    font-family: Arial;
                    text-align: center;
                    background: #f4f4f4;
                    padding: 50px;
                }
                h1 { color: #333; }
                button {
                    padding: 15px 25px;
                    margin: 10px;
                    font-size: 18px;
                    cursor: pointer;
                }
            </style>
        </head>
        <body>
            <h1>🐱 Cats vs Dogs 🐶</h1>
            <h2>Which one do you like more?</h2>
            <button onclick="alert('You selected Cats!')">🐱 Cats</button>
            <button onclick="alert('You selected Dogs!')">🐶 Dogs</button>
            <p>Application deployed using Kubernetes - Version 2</p>
        </body>
        </html>
    `);
});

app.get("/health", (req, res) => {
    res.status(200).json({ status: "healthy" });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
