import { useState } from 'react'
import './App.css'
import TaskForm from './compenents/TaskForm';
import Filter from './compenents/Filter';
import Tasklist from './compenents/Tasklist';


function App(){
  const [tabTaches, setTache]=useState([
    {id:1, titre:"preparer les composants", priorité:"basse",terminee: true},
    {id:2, titre:"configurer", priorité:"moyenne",terminee: false},
    {id:3, titre:"cree les fichiers", priorité:"haute",terminee: true},

  ])
  return (
    <div className=' mt-2 '>
      <div className='d-flex card px-4 py-2 bg-white container'>
    <h1 className='text-center'>GESTIONNAIRE DE TACHES</h1>
    <TaskForm></TaskForm>
    <Filter></Filter>
    <Tasklist listeTaches={tabTaches}></Tasklist>
      </div>

    </div>
  );
}

export default App
