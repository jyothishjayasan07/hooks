import React, { useContext } from 'react'
import { languageContext } from './LanguageProvder'

const Greetings = () => {
    const {language}=useContext(languageContext)
    const messages = {
        En: "Hello, Welcome!",
        Fr: "Bonjour, Bienvenue!",
        Es: "¡Hola, Bienvenido!",
      };
  return (
    <div>
        {messages[language]||"Hello"}
    </div>
  )
}

export default Greetings