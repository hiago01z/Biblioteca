import express, { Router } from "express";
import path from "path"
import { fileURLToPath  } from "url";   


const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rotas = {
    inicio: "../../frontend/src/html/main.html",
    livros: "../../frontend/src/html/livros.html",
    autores: "../../frontend/src/html/autores.html",
    loginAdmin: "../../frontend/src/admin/html/login.html",
    admin: "../../frontend/src/admin/html/main.html"

}
const frontendPath = path.resolve(__dirname, "../../frontend");  

app.use(express.static(frontendPath));

app.get('/', (req, res)=>{
    res.status(200).sendFile(path.resolve(__dirname, rotas.inicio));
});
app.get('/livros', (req, res)=>{
    res.status(200).sendFile(path.resolve(__dirname, rotas.livros))
})
app.get('/autores', (req, res)=>{
    res.status(200).sendFile(path.resolve(__dirname, rotas.autores))
})
app.get('/loginadmin', (req, res)=>{
    res.status(200).sendFile(path.resolve(__dirname, rotas.loginAdmin))
})
app.get('/admin', (req, res)=>{
    res.status(200).sendFile(path.resolve(__dirname, rotas.admin))
})

export default app