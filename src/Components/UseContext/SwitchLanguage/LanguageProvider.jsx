import React, { createContext, useState } from 'react'
export const languageContext=createContext();
const LanguageProvder = ({children}) => {
   const[language,setLanguage]=useState("En");


  return (
    <div>
        <languageContext.Provider value={{language,setLanguage}}>
            {children}
        </languageContext.Provider>
    </div>
  )
}

export default LanguageProvder