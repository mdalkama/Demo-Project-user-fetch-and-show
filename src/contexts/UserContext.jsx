import {createContext, useContext} from 'react';

const UserContext = createContext();

export const UserProvider = ()=>{
    return <UserContext.Provider value={{}}></UserContext.Provider>
}