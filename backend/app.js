//l'API et le serveur express

import express from 'express'
import cors from 'cors'
import bcrypt from 'bcrypt'
import {getUsers, addUser, getUserById, deleteUser, updateUser, logIn, getUserByEmail} from '../backend/db.js'


//bind de l'app
const app = express()
app.use(cors())
app.use(express.json())


app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).send('Something broke!')
})

app.listen(3000, () => {
    console.log('Server is running on port 3000')
})


//ENDPOINTS DE L'API

app.get('/users', async (req, res) => {
    const users = await getUsers()
    if(users != undefined){
        res.status(200).send(JSON.stringify({'data':users}))
    }
    else if(users==[]){
        res.status(404).send('No users in database at the moment...')
    }
    else{
        res.status(500).send('could not recover data from db.js')
    }
})

app.get('/users/:id', async (req, res) => {
    try{
        const id = req.params.id

        const user = await getUserById(id)

        if(user==false){
            res.status(404)
            res.send(JSON.stringify({'error':'user not found in app.js'}))
        }
        else{
            res.status(200)
            res.status(200).send(JSON.stringify({'data':user}))
        }
    }
    catch(error){
        res.status(500)
        res.send(JSON.stringify({'error':error}))
    }
})

app.post('/users', async (req, res) => {
    const data = req.body

    const fullname = data.fullname
    const pseudo = data.pseudo
    const email = data.email
    const password = data.password

    if(fullname && pseudo && email && password){
        const response = await addUser(fullname, pseudo, email, password)
        if(response==201){
            res.status(201)
            res.send(JSON.stringify({'server response':'successfully inserted'}))
        }
        else{
            res.status(406)
            res.send(JSON.stringify({'SQL error':response}))
        }
    }
    else{
        res.status(406)
        res.send(JSON.stringify({'error':'data insertion not successful'}))
    }

    res.status(500)
})

app.delete('/users/:id', async (req, res) => {
    console.log(req.params.id)
    try{
        const id = req.params.id
        const deleted = await deleteUser(id)

        res.status(deleted)

        if(deleted==200){
            res.send(JSON.stringify({'response':'successfully deleted from database'}))
        }
        else{   
            res.send(JSON.stringify({'response':'cannot delete user by id specified in app.js'}))
        }
    }
    catch(error){
        res.status(500)
        res.send(JSON.stringify({'error':error}))
    }
})

app.put('/users', async (req, res) => {
    try{
        const data = req.body
        const updated = await updateUser(data.id, data.fullname, data.pseudo, data. email, data.password)

        if(updated==200){
            res.status(updated)
            res.send(JSON.stringify({'server message':'successfully updated'}))
        }
        else if(updated==404){
            res.status(updated)
            res.send(JSON.stringify({'error at updateUser()':'cannot update user'}))     
        }
        else{
            res.status(406)
            res.send(JSON.stringify({'error at updateUser() ':updated}))
        }
    }
    catch(error){
        res.status(500)
        res.send(JSON.stringify({'error':'cannot update user in app.js'}))
    }
})

app.post('/users/login', async (req, res) => {
    const request = req.body
    const email = request.user.email
    const password = request.user.password

    const login = await logIn(email, password)
    const user = await getUserByEmail(email)
    if(login!=500){
        if(login==200){
            res.status(200)
            res.send(JSON.stringify({'response':'authentified', 'user':user[0]}))
        }
        else if(login==406){
            res.status(406)
            res.send(JSON.stringify({'response':'invalid password'}))
        }
        else if(login==404){
            res.status(404)
            res.send(JSON.stringify({'response':'not found'}))
        }
    }
    else{
        res.status(500)
        res.send(JSON.stringify({'server error Log-In ':login}))
    }

})