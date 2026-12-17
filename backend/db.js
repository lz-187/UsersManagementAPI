//interaction mySQL NodeJS avec la database

import mysql from 'mysql2'
import bcrypt from 'bcrypt'


const bdd = mysql.createPool({
        host:'127.0.0.1',
        user:'root',
        password:'',
        database:'node_api'
    }).promise()



export async function getUserById(id){
    try{
        const user = await bdd.query('SELECT * FROM users WHERE id = ?', [id])
        if(user[0].length>0){
            return user[0]
        }
        else{
            return false
        }
    }
    catch(error){
        console.error('error at getUserById() : ', error)
    }
}


export async function getUsers(){
    try{
        const users = await bdd.query("SELECT * FROM users")
        return users[0]
    }
    catch(error){
        console.error('error at getUsers()', error)
    }
}

export async function addUser(fullname, pseudo, email, password){
    try{
        const newPassword = await bcrypt.hash(password, 10)
        const insertData = await bdd.query('INSERT INTO users(fullname, pseudo, email, password) VALUES(?, ?, ?, ?)', [fullname, pseudo, email, newPassword])

        return 201
    }
    catch(error){
        console.error('error at addUsers() : ', error)
        return error
    }
}


export async function deleteUser(id){
    try{
        const toDelete = await getUserById(id)
        if(toDelete==false){
            return 404
        }
        const deleted = await bdd.query('DELETE FROM users WHERE id = ?', [id])
        return 200
    }
    catch(error){
        console.error('error at deleteUser() : ', error)
        return 500
    }
    
}

export async function updateUser(id, fullname, pseudo, email, password){
    try{
        const toUpdate = await getUserById(id)
        if(!toUpdate){
            return 404
        }

        const updating = await bdd.query('UPDATE users SET fullname = ?, pseudo = ?, email = ?, password = ? WHERE id = ?', [fullname, pseudo, email, password, id])
        return 200
    }
    catch(error){
        console.error('error at updateUser() : ', error)
        return error
    }
}

export async function getUserByEmail(email){
    try{
        const user = await bdd.query('SELECT * FROM users WHERE email = ?', [email])
        return user[0]
    }
    catch(error){
        console.error('Erreur getUserByEmail() db.js : ', error)
        return false
    }
}

export async function logIn(email, password){
    try{
        const checkUser = await getUserByEmail(email)

        if(checkUser.length>0){
            const hashed = checkUser[0].password

            if(await bcrypt.compare(password, hashed)){
                return 200
                //JSON.stringify({'response':'authentified'})
            }
            else{
                return 406
                //JSON.stringify({'response':'invalid password'})
            }
        }
        else{
            return 404
            //JSON.stringify({'response':'not found'})
        }
    }
    catch(error){
        console.error('Error logIn db.js : ', error)
        return 500
    }
}


//finir la connexion mySql pour continuer à utiliser le terminal
//await bdd.end()
