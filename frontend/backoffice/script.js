import {getUsers, deleteUser} from './fetch_functions.js'

//id, fullname, pseudo, email, bouton supprimer

function fillTable(id, fullname, pseudo, email, created, container){
    let tr = document.createElement('tr')

    let td1 = document.createElement('td')
    let idP = document.createElement('p')
    idP.textContent=String(id)
    td1.appendChild(idP)

    let td2 = document.createElement('td')
    let fullnameP = document.createElement('p')
    fullnameP.textContent=fullname
    td2.appendChild(fullnameP)

    let td3 = document.createElement('td')
    let pseudoP = document.createElement('p')
    pseudoP.textContent=pseudo
    td3.appendChild(pseudoP)

    let td4 = document.createElement('td')
    let emailP = document.createElement('p')
    emailP.textContent=email
    td4.appendChild(emailP)

    let td5 = document.createElement('td')
    let createdP = document.createElement('p')
    createdP.textContent=created
    td5.appendChild(createdP)

    let td6 = document.createElement('td')
    let deleteBtn = document.createElement('button')
    deleteBtn.textContent='delete'
    deleteBtn.setAttribute('id', String(id))
    td6.appendChild(deleteBtn)

    tr.appendChild(td1)
    tr.appendChild(td2)
    tr.appendChild(td3)
    tr.appendChild(td4)
    tr.appendChild(td5)
    tr.appendChild(td6)

    container.appendChild(tr)
}

let userTable = document.getElementById('userTable')

async function displayUsers(container){
    let users = await getUsers()

    for(let i=0; i<users.length; i++){
        fillTable(users[i].id, users[i].fullname, users[i].pseudo, users[i].email, users[i].created_at, container)
    }
}

displayUsers(userTable)