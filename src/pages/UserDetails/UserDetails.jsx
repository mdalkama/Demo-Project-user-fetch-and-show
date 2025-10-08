import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import Navbar from '../../components/Navbar'

const UserDetails = () => {
    const { id } = useParams()
    const [user, setUser] = useState({});
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const Navigate = useNavigate()

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const data = await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
                setUser(data.data)
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false)
            }

        }
        fetchUser()
    }, [id])

    if (loading) {
        return <h1 className='h-screen w-full flex justify-center items-center font-medium text-2xl text-gray-800'>Loading Users ....</h1>
    }

    if (error) {
        return <h1 className='h-screen w-full flex justify-center items-center font-medium text-2xl text-gray-800'>{error}</h1>
    }


    return (
        <div>
            <Navbar />
            <div className='w-full h-[calc(100vh-65px)] flex flex-col gap-8 justify-start items-center py-10 '>
                <div className='w-full px-10 text-start'>
                    <button onClick={()=>{
                        Navigate("/")
                    }} >Back to home</button>
                </div>
                {/* profile */}
                <div className='h-[150px] w-[80%] border-1 border-gray-300 flex items-center p-8 justify-between' >
                    <div className='flex items-center gap-4'>
                        <div className='h-[100px] w-[100px] bg-gray-500 rounded-full flex items-center justify-center text-4xl font-normal text-white'>
                            {user?.name.split(" ")[0][0]}
                        </div>
                        <div>
                            <h1>{user?.name}</h1>
                            <h4>@{user?.username}</h4>
                            <h4>{user?.email}</h4>
                        </div>
                    </div>
                </div >
                <div className='flex w-[80%] gap-4'>
                    {/* company details */}
                    <div className='w-1/2 border-1 border-gray-300 p-4'>
                        <h1>Company Details</h1>
                        <div className='mt-5'>
                            <h2>Name: {user?.company?.name}</h2>
                            <h2>Bs: {user?.company?.bs}</h2>
                            <h2>Catch Phrase: {user?.company?.catchPhrase}</h2>
                        </div>
                    </div>
                    {/* address */}
                    <div className='w-1/2 border-1 border-gray-300 p-4'>
                        <h1>Address</h1>
                        <div className='mt-5'>
                            <h2>City: {user?.address?.city}</h2>
                            <h2>Street: {user?.address?.street}</h2>
                            <h2>Zip Code: {user?.address?.zipcode}</h2>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UserDetails
