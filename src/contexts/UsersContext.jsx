import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const UsersContext = createContext();


export const UsersProvider = ({ children }) => {

    const [users, setUsers] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(()=>{
        setLoading(true)
        const fetchUser = async()=>{
            try {
                const data = await axios.get('https://jsonplaceholder.typicode.com/users')
                setUsers(data.data)
            } catch (error) {
                setError(error.message)
            }finally{
                setLoading(false);
            }
        }
        fetchUser()
    },[])

    return (
        <UsersContext.Provider value={{ users, loading, error }}>
            {children}
        </UsersContext.Provider>
    )
}

export const UseUsers = () => {
    const useUsers = useContext(UsersContext);
    return useUsers;
}