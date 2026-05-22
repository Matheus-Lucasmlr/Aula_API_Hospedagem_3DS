import express from 'express';
import { request } from 'node:http';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config()

const app = express()
app.use(cors())

const personagens = [

    { id: 1, nome: "Jett", funcao: "Duelista" },
    { id: 2, nome: "Phoenix", funcao: "Duelista" },
    { id: 3, nome: "Reyna", funcao: "Duelista" },
    { id: 4, nome: "Raze", funcao: "Duelista" },
    { id: 5, nome: "Yoru", funcao: "Duelista" },
    { id: 6, nome: "Neon", funcao: "Duelista" },
    { id: 7, nome: "Iso", funcao: "Duelista" },
    { id: 8, nome: "Waylay", funcao: "Duelista" },

    { id: 9, nome: "Sova", funcao: "Iniciador"},
    { id: 10, nome: "Breach", funcao: "Iniciador" },
    { id: 11, nome: "Skye", funcao: "Iniciador" },
    { id: 12, nome: "KAYO", funcao: "Iniciador" },
    { id: 13, nome: "Fade", funcao: "Iniciador"},
    { id: 14, nome: "Gekko", funcao: "Iniciador"},
    { id: 15, nome: "Tejo", funcao: "Iniciador" },

    { id: 16, nome: "Brimstone", funcao: "Controlador"},
    { id: 17, nome: "Viper", funcao: "Controlador"},
    { id: 18, nome: "Omen", funcao: "Controlador"},
    { id: 19, nome: "Astra", funcao: "Controlador" },
    { id: 20, nome: "Harbor", funcao: "Controlador"},
    { id: 21, nome: "Clove", funcao: "Controlador" },
    { id: 22, nome: "Miks", funcao: "Controlador" },

    { id: 23, nome: "Sage", funcao: "Sentinela" },
    { id: 24, nome: "Cypher", funcao: "Sentinela"},
    { id: 25, nome: "Killjoy", funcao: "Sentinela"},
    { id: 26, nome: "Chamber", funcao: "Sentinela" },
    { id: 27, nome: "Deadlock", funcao: "Sentinela"},
    { id: 28, nome: "Vyse", funcao: "Sentinela"},
    { id: 29, nome: "Veto", funcao: "Sentinela"},
];

app.get("/", (request, response) =>{
    response.send("<h1> API Rodando </h1>");
});

app.get("/personagens", (request,response) =>{
    response.status(200).json(personagens);
});

app.get("/personagens/id/:id", (request,response)=>{
    const id = parseInt(request.params.id);
    const personagem = personagens.find(p => p.id === id);

    if (!personagem){
        return response.status(404).json({ mensagem: "personagem não encontrado!"});
    }

    response.status(200).json(personagem);

});

app.get("/personagens/nome/:nome", (request,response)=>{
    const nome = request.params.nome.toLowerCase();
    const personagem = personagens.find(p => p.nome.toLowerCase() === nome);

    if (!personagem){
        return response.status(404).json({ mensagem: "personagem não encontrado!"});
    }

    response.status(200).json(personagem);
});

app.get("/personagens/funcao/:funcao", (request,response)=>{
    const funcao = request.params.funcao.toLowerCase();
    const personagem = personagens.filter(p => p.funcao.toLowerCase() === funcao);

    if (personagem.length === 0 ){
        return response.status(404).json({ mensagem: "personagem não encontrado!"});
    }

    response.status(200).json(personagem);
});

app.listen(process.env.PORTA, (request, response) =>{
    console.log(`Servidor rodando: http://127.0.0.1:${process.env.PORTA}`);
});