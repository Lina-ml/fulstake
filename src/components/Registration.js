import { useState } from "react"

function Registration() {

    // const[form , setForm] = useState({
    //     firstName:"",
    //     lastName:"",
    //     Email:"",
    //     password:"",
    // });

    const [firstName, setFirstName] = useState("")
    const [lastName, setLastName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    console.log(firstName, lastName, email, password);


    const handleRegister = async () => {
        if (!firstName || !lastName || !email || !password) {
            alert("Заполните поле")
            return
        }


        const data = { firstName, lastName, email, password }

        try {
            const response = await fetch("http://localhost:5000/api/user/registration", {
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
            Регистрация

            <form>
                <label>Имя:</label>
                <input type="text" placeholder="Введите имя..." onChange={(event) => setFirstName(event.target.value)} />
                <label>Фамилия:</label>
                <input type="text" placeholder="Введите фамилию..." onChange={(event) => setLastName(event.target.value)} />
                <label>Email:</label>
                <input type="email" placeholder="Введите email..." onChange={(event) => setEmail(event.target.value)} />
                <label>Пароль:</label>
                <input type="password" placeholder="Введите пароль..." onChange={(event) => setPassword(event.target.value)} />
                <button onClick={() => handleRegister()}>Зарегистрироваться</button>

            </form>

        </>

    )



}

export default Registration