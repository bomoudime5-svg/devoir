import { useState } from "react"
import UserProfil from "./components/UserProfil"
import UserForm from "./components/UserForm"

function App() {
  const [UserList, setUsers] = useState([
    { id: 1, name: "Louf__XIX", age: 29, isOnline: true },
    { id: 2, name: "Ada Fass", age: 35, isOnline: false },
    { id: 3, name: "Mareme", age: 19, isOnline: true },
    { id: 4, name: "Baba Prestige", age: 19, isOnline: false },
    { id: 5, name: "Souky Diallo", age: 39, isOnline: true }

  ]);

const changeStatut=(idUser)=> {
  let userListModif = UserList.map(u => u.id == idUser ? {...u, isOnline: !u.isOnline} : u); //... permet de copier l'element de u
  setUsers(userListModif);
}

const supprimer=(IdUser)=>{
  let users = UserList.filter((U) => U.Id !=idUser);
  setUsers(users)
}

const addUser =(user)=>{
  let newUser = {
    id: UserList.length+1, 
    name: user.name,
    age: user.age,
    isOnline: true
  }
  setUsers([...UserList, newUser]);
}
  return (
    <div style={{ padding: "20px" }}>
        <UserForm onAddUser={addUser}/>  
        
      <h1>Liste des utilisateurs</h1>
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {
          UserList.map((user) => (
            <UserProfil name={user.name} age={user.age} isOnline={user.isOnline} key={user.id} onChangeStatut={()=> changeStatut(user.id)}
            onDelete={()=> supprimer(user.id)}></UserProfil>
          ))
        }
      </div>

    </div>
  )
}

export default App