import React from 'react'
import { Link } from 'react-router-dom'

const Nav = () => {
    return (
        <>
            <div className='Nav-container'>

                <div className='title'>
                    <h1>User-Data</h1>
                </div>

                <div className='Nav-links'>
                    <Link to='/' className='Nav-text'>
                        <li>Home</li>
                    </Link>

                    <Link to='/data' className='Nav-text'>
                        <li>User-Data</li>
                    </Link>
                </div>

            </div>
        </>
    )
}

export default Nav