export async function getUsers(){
    try{
        const response = await fetch('http://localhost:3000/users', {method:'GET', headers:{'Accept':'application/json', 'Content-Type':'application/json'}})
        const data = await response.json()

        const users = data.data

        return users
    }
    catch(error){
        console.error('error : ', error)
    }
}

export async function deleteUser(id){
    try{
        const toDelete = await fetch('http://localhost:3000/users/'+String(id), {method:'DELETE'})
        
        const response = toDelete.json()
        
        return response.response
    }
    catch(error){
        console.error('Erreur backoffice deletUser() : ', error)
    }
}