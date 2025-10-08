import {useState} from 'react';

const Navbar = ({ filter = null }) => {
    const [searchParams, setSearchParams] = useState('');
    return (
        <div className='h-[65px] shadow-sm bg-white box-shado w-full flex justify-between items-center px-8'>
            <div className='font-bold text-2xl'>
                LOGO
            </div>
            {
                filter != null &&
                <div className='h-[40px] bg-white flex items-center justify-between  w-[400px]'>
                    <input onChange={(e) => {
                        setSearchParams(e.target.value)
                    }}
                        value={searchParams}
                        type="text" placeholder='Search User' className='bg-white h-full w-full px-2 border-1 border-r-0 border-gray-300' />
                    <button onClick={() => {
                        filter(searchParams)
                        setSearchParams('')
                    }} className='px-2 bg-black h-full text-white cursor-pointer'>Search</button>
                </div>
            }
            
        </div>
    )
}
export default Navbar
