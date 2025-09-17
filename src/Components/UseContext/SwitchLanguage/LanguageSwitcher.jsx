import React, { useContext } from 'react'
import { languageContext } from './LanguageProvder'

const LangaugeSwitcher = () => {
    const{language,setLanguage}=useContext(languageContext)
  return (
    <div>
        <h1>Current Language:{language}</h1>
        <button onClick={()=>setLanguage("En")}>English</button>
        <button onClick={()=>setLanguage("Fr")}>French</button>
        <button onClick={()=>setLanguage("Es")}>Spanish</button>
    </div>
  )
}

export default LangaugeSwitcher