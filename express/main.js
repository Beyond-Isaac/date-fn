// import express from 'express'

// const app = express()

// app.listen(3000, () => {
//   console.log('Rodando http://localhost:3000')
// })

// app.get("/aluno", (req, res) => {
//     console.log("Posso entrar, professor?") 
//     res.send("Pode entrar.")
// })

// app.get("/professor", (req, res) => {
//     console.log("catapimbas") 
//     res.send("Prova dia 13. Boa sorte!")
// })

//=============================================================================================================================//

import express from "express"

const app = express()

app.use(express.json())

let frutas = [
    {id: 1, title: "Goiaba"},
    {id: 2, title: "Abacaxi"},
    {id: 3, title: "Maça"},
    {id: 4, title: "Banana"}
] 

app.listen(3000, () => {
    console.log("Vamos analisar as frutas!")
})

app.get("/frutas", (req, res) => {
    res.json(frutas)
})

app.post("/frutas", (req, res) => {
    const { title } = req.body
    const newFruit = {id:frutas.length + 1, title}
    frutas.push(newFruit)
    res.status(201).json(newFruit)
    console.log(frutas.length)
})






