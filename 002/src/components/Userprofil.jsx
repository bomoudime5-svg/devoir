export default function UserProfil({ name, age, isOnline, onChangeStatut}) {
    return (
        <div style={{
            padding: "15px", margin: "10px", borderRadius: "10px", border: "2px solid black", width: "200px",
        }}>
            <h2>{name}</h2>
            <p>Age : {age} ans</p>
            <p>Statut :{isOnline ? "🟢 En ligne" : "🔴 Hors ligne"}</p>
            <button style={{padding : "5px", borderRadius : "5px", backgroundColor : isOnline ? "red" : "lightgreen", border : "none"}} 
            onClick={onChangeStatut}>{isOnline ? "Déconnecter" : "Connecter"}</button>
            <button></button>
        </div>
    )
}