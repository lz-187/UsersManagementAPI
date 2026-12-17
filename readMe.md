## API REST NodeJS Express
API NodeJS respectant les principes et règles RESTful

## Interface 
page d'accueil -> frontend/client/index.html
console de gestion des utilisateurs -> frontend/backoffice/index.html

## API
dossier backend/

app.js -> appels API et fonctions de la base de données
db.js -> fonctions AJAX d'appels de requêtes SQL préparées 

## Endpoints

Six endpoints sont initialisés pour l'instant 

POST 
/users qui crée un user
/users/login qui log un user en verifiant les données envoyés par le front en fetch

GET
/users qui affiche tous les users
/users/id qui affiche un utilisateur défini

PUT
/users qui update les données d'un user avec les données en body de la requête

DELETE
/users/id qui delete selon l'id

## Configuration

1. cd backend 
2. npm run dev
3. cd ../frontend/client
4. ouvrir index.html en LiveServer