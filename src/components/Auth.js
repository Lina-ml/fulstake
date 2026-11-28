//  function Auth(){


//     return(
//          <>
//          Авторизация
         
//          </>

//     )


    
//  }

//  export default Auth

import { useState } from "react"

function Authorization() {

    // const[form , setForm] = useState({
    //     firstName:"",
    //     lastName:"",
    //     Email:"",
    //     password:"",
    // });

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    console.log(email, password);


    const handleAuth = async () => {
        if (!email || !password) {
            alert("Заполните поле")
            return
        }


        const data = {email, password }

        try {
            const response = await fetch("http://localhost:5000/api/user/login", {
                method: "POST",
                headers: {
                    'Content-Type': "application/json"
                },
                body: JSON.stringify(data)



            })


            const result = await response.json()

            if (!response.ok) {
                throw new Error(data.message || "Ошибка при регистрации")
            }


            localStorage.setItem("token", data.token)


            // return data

        } catch (err) {
            alert(err)
        }

    }



    return (
        <>
            Авторизация

            <form>
            
                <label>Email:</label>
                <input type="email" placeholder="Введите email..." onChange={(event) => setEmail(event.target.value)} />
                <label>Пароль:</label>
                <input type="password" placeholder="Введите пароль..." onChange={(event) => setPassword(event.target.value)} />
                <button onClick={() => handleAuth()}>Войти</button>

            </form>

        </>

    )



}

export default Authorization