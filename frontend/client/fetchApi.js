//tous les fetchs à l'API

export async function getUsers(){
    try{
        const response = await fetch('http://localhost:3000/users', {method:'GET', headers:{'Content-Type':'application/json', 'Accept':'application/json'}})
        const data = await response.json()

        return data.data
    }
    catch(error){
        console.error('client/script.js error at getUsers() : ', error)
    }
}

export async function addUser(fullname, pseudo, email, password){
    try{
        let data = {'fullname':fullname,'pseudo':pseudo,'email':email,'password':password}
        data = JSON.stringify(data)
        
        const sendData = await fetch('http://localhost:3000/users', {method:'POST', body:data, headers:{'Accept':'application/json', 'Content-Type':'application/json'}})

        return sendData
    }
    catch(error){
        console.error('client/fetchApi.js error at addUser() : ', error)
    }
}

export async function getPassword(email){
    try{
        const users = await getUsers()

        let password = null
        if(users){
            users.forEach(user=>{
                if(user.email==email){
                    password = user.password
                }
            })
        }

        if(password){
            return password
        }

    }
    catch(error){
        console.error('client/fetchApi.js error at getPassword() : ', error)
    }
}

export async function login(email, password){
    try{
        let userData = {'email':email, 'password':password}
        let checkUser = JSON.stringify({"user":userData})

        const logging = await fetch('http://localhost:3000/users/login', {method:'POST', body:checkUser, headers:{'Accept':'application/json', 'Content-Type':'application/json'}})
        
        const response = await logging.json()
        console.log(response.response)

        return response
    }
    catch(error){
        console.error('Error login in frontend fetch : ',error)
        return error.message
    }
}

console.log(await login('test2@test.com', 'testeur'))