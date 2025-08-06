import { useEffect, useState, useRef, use } from 'react'
import '../../pages/Home/style.css'
import './style.css'
import api from '../../services/api'


function Home() {

 const [users, setUsers] = useState([])

 const inputName = useRef()
 const inputAge = useRef()
 const inputEmail = useRef()

  async function getUsers(){
    const usersFromApi = await api.get('/usuarios')
    setUsers(usersFromApi.data)

  }

  async function createUsers(){
    await api.post('/usuarios',{
      name: inputName.current.value,
      age: inputAge.current.value,
      email: inputEmail.current.value
    })
    getUsers()

  }

  async function deleteUsers(id){
    await api.delete(`/usuarios/${id}`)
    getUsers()
  }

  useEffect(() => {
    getUsers()
  
  }, [])
  

  return (

    <div className="container">
      <form>
        <h1>Cadastro de usuários</h1>
        <input placeholder='Nome' type="text" name='nome' id='nome'ref={inputName}/>
        <input placeholder='Idade' type="number" name='idade' id='idade'ref={inputAge}/>
        <input placeholder='E-mail' type="email" name='email' id='email' ref={inputEmail}/>
        <button type='button' onClick={createUsers}>Cadastrar</button>
      </form>

      {users.map(users => (

        <div key={users.id} className='card'>
          <div>
            <p>Nome: <span>{users.name}</span></p>
            <p>Idade: <span>{users.age}</span></p>
            <p>E-mail: <span>{users.email}</span></p>
          </div>
          <button onClick={() => deleteUsers(users.id)}>
            <img width="30" height="30" src="https://img.icons8.com/ios-glyphs/30/filled-trash.png" alt="filled-trash"/>
          </button>
        </div>

      ))}


    </div>


  )
}

export default Home
