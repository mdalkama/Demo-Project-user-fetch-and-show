import { useState, useEffect } from 'react'
import Navbar from '../../components/Navbar'
import { UseUsers } from '../../contexts/UsersContext'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    const { users, error, loading } = UseUsers();
    const [filteredUser , setFilteredUser] = useState([]);

    useEffect(()=>{
        setFilteredUser(users)
    },[users])

    const filter = (filter) => {
        const filtered = users.filter((data) => 
            (data.name.toLowerCase().includes(filter.toLowerCase()) || 
        data.username.toLowerCase().includes(filter.toLowerCase()) || 
        data.email.toLowerCase().includes(filter.toLowerCase()))
        )
        setFilteredUser(filtered)
    }
    if (loading) {
        return <h1 className='h-screen w-full flex justify-center items-center font-medium text-2xl text-gray-800'>Loading Users ....</h1>
    }

    if (error) {
        return <h1 className='h-screen w-full flex justify-center items-center font-medium text-2xl text-gray-800'>{error}</h1>
    }

    return (
        <div className='h-full w-full'>
            <Navbar filter={filter} />
            <div className='h-[calc(100vh-65px)] w-full'>
                {
                    <div className='h-full w-full flex flex-col gap-8 overflow-scroll items-center justify-start py-10'>
                        {
                            filteredUser.length !== 0 ?
                            filteredUser.map((data, idx) => {
                                return <Card key={idx} data={data} />
                            }):
                            <h1 className='h-screen w-full flex justify-center items-center font-medium text-2xl text-gray-800'>No User Found</h1>
                        }
                    </div>
                }
            </div>
        </div>
    )
}


const Card = ({ data }) => {
    const Navigate = useNavigate();

    return (
        <div className='h-[150px] w-[80%] border-1 border-gray-300 flex items-center p-8 justify-between'>
            <div className='flex items-center gap-4'>
                <div className='h-[100px] w-[100px] bg-gray-500 rounded-full flex items-center justify-center text-4xl font-normal text-white'>
                    {data.name.split(" ")[0][0]}
                </div>
                <div>
                    <h1>{data.name}</h1>
                    <h4>@{data.username}</h4>
                    <h4>{data.email}</h4>
                </div>
            </div>
            <button className='cursor-pointer' onClick={() => {
                Navigate(`./user/${data.id}`)
            }}>View Profile</button>
        </div>
    )
}


export default Home



