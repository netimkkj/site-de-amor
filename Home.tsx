
import { useEffect, useState } from 'react'
import Button from '../components/Button'

const Home = () => {
    let text = "Feliz 1 mês, meu amor!💘"
    const [_, setCount] = useState(0)
    const [textState, setTextState] = useState("")
    const [buttonDisabled, setButtonDisabled] = useState(true)    

    useEffect(() => {
        const interval = setInterval(() => {
            setCount((prevCount) => {
                if (prevCount < text.length) {
                    setTextState(text.substring(0, prevCount + 1))
                    return prevCount + 1
                } else {
                    setButtonDisabled(false)
                    clearInterval(interval)
                    return prevCount
                }
            })
        }, 60)

        return () => clearInterval(interval) // Limpeza do intervalo quando o componente for desmontado ou a lógica mudar
    }, [])

    return (
        <div className="flex flex-col justify-center items-center min-h-screen gap-4">
            <p className="font-bold">{textState}</p>
            <Button disabled={buttonDisabled} to='/raspadinha'>
                Próximo
            </Button>
        </div>
    )
}

export default Home