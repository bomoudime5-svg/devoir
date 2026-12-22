import { useState } from "react"
export default function UserForm({onAddUser}) {
    const [nom, setNom]= useState("");
    const [age, setAge]= useState("");
    const onclickSubmit =(e) =>{
        e.preventDefault();
        onAddUser({name:nom, age:age });
        setNom("");
        setAge("");
    }

    return (
        <form onSubmit={onclickSubmit}>
            <input type="text" value={nom}  onChange={(e)=> setNom(e.target.value)} placeholder="Entrer le nom"/>
            <input type="number" value={age} onChange={(e)=> setAge(e.target.value)} placeholder="Entrer l'age"/>
            <button type="submit" style={{ backgroundColor: 'blue', color: 'white', border: 'none', padding: '5px', borderRadius: '5px' }}>Valider</button>
        </form>
    
    )
}