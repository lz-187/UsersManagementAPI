vidéo : https://www.youtube.com/watch?v=Hej48pi_lOc

config mysql
commande mysql Path

npm install mysql2
mysql -u root -p
show databases;

ensuite on fait npm init-y pour le package json
"type":"module" dans packages json : pk ? -> autoriser les import export

npm i mysql2 
checking mysql...

dans db.js 
import mysql
createPool({}) tout comme db.php avec PDO
en faire une promesse (.promise())


SA PERMET A LA BDD DE S'ADAPTER EN FONCTION DE L'ENVIRONNEMENT au lieu de mettre 127.0.0.1
pour la config de bdd 
process.env.VARIABLE etc pour les 4 valeurs
pour se faire : créer un fichier .env avec pour seul contenu les variables en globales de la db
npm i dotenv
puis import dotenv from 'dotenv' 
dotenv.config() dans le fichier cible


await bdd.query('SELECT * FROM users WHERE id = ?', [id])
equivalent de .prepare() avec PDO PHP

export les fonctions async de db

npm install 'express@5'

import express from 'express'
error handling de express
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).send('Something broke!')
})

app.listen(8080,()=>{console.log('server is running')})

configuration des requêtes http :

app.get('/users', async (req, res) => {const users = await getUsers(); res.send(users)})


utiliser nodemon pour automatiquement restart l'application dès qu'on update les fichiers
npm i -D nodemon

dans packages.json, dans scripts, mettre "dev":"npx nodemon app.js"
après on peut taper la commande npm run dev que dans le fichier cible.

app.use(express.json()) pour pouvoir manipuler du json

pour les paramètres des requêtes delete et get
req.params.id
pour un id
l'url c'est : users/:id

Pour pas que le navigateur bloque le front et fetch avec CORS
je dois faire :
npm install cors
import cors from 'cors'
app.use(cors())


//////// PLUS LOIN

Pour faire un crud users il faut enregistrer des mots de passe en base
hors on doit à tout prix les hasher
voici comment faire cela avec Node JS à l'image de PHP et password_hash()

npm install bcrypt
import bcrypt from 'bcrypt'
const password = 'monMotDePasseSuperSecret';
const saltRounds = 10; // équivalent au coût dans password_hash()

const hashed = bcrypt.hash(password, saltRounds)
const verified = bcrypt.compare(password, hashed)


