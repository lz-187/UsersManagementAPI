//script partagé par signin et login

import {getUsers, addUser, getPassword, login} from './fetchApi.js'

let isLogged = false;
if(sessionStorage.getItem('userLogged')){
    isLogged=true;

    //récupérer le password hashé pour le login
}


const users = await getUsers()

if(!isLogged){

    if(localStorage.getItem('currentPage')){
        const page = localStorage.getItem('currentPage')
        if(page=='signin'){

            let btn = document.getElementById('submit');


            btn.addEventListener('click', async function(e){
                e.preventDefault()
                const emails = [];
                const pseudos = [];
                try{
                    if(users.length!=0){
                        users.forEach(user=>{emails.push(user.email)})
                        users.forEach(user=>{pseudos.push(user.pseudo)})
                    }
                }
                catch(error){
                    console.log('error at signin submit button event listener first trycatch bloc : ', error)
                }

                let fullname = document.getElementById('fullname').value
                let pseudo = document.getElementById('pseudo').value
                let email = document.getElementById('email').value
                let password = document.getElementById('password').value

                let compteur=0

                console.log(pseudo, email, password)
                if(pseudo.includes(' ')){
                    alert('No space in the pseudo')
                }
                else if(pseudos.includes(pseudo)){
                    alert('pseudo already taken')
                }
                else{
                    compteur+=1
                }

                if(emails.includes(email)){
                    alert('email already taken')
                }
                else{
                    compteur+=1
                }

                if(password.length<5){
                    alert('password must contain at least five caracters')
                }
                else{
                    compteur+=1
                }
                
                
                if(compteur==3){
                    console.log(compteur)
                    try{
                        if(addUser(fullname, pseudo, email, password)){
                            alert('successfully signed-in!')
                            const userLogged = {'pseudo':pseudo, 'password':await getPassword(email)}
                            sessionStorage.setItem('userLogged', JSON.stringify(userLogged))
                            window.location.href='index.html'
                        }
                    }
                    catch(error){
                        console.error('Error at addUser() trycatch bloc in addEventListener of submit signin : ', error)
                    }
                }
            })
        }
        else{
            let btn = document.getElementById('submitLog');

            btn.addEventListener('click', async function(e){
                e.preventDefault()

                let email = document.getElementById('emailLog').value
                let password = document.getElementById('passwordLog').value

                
                if(email!='' && password!=''){
                    const logged = await login(email, password)
                    if(logged.user){
                        let completeUser = logged.user
                        alert('logged-in!')
                        sessionStorage.setItem('userLogged', JSON.stringify(completeUser))
                        window.location.href='index.html'
                    }
                    else{
                        alert(logged.response)
                    }
                }
                else{
                    alert('champs manquants')
                }
            })
        }
    }
}