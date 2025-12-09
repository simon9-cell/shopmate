import {NavLink} from 'react-router-dom'
import {default as logo} from '../assets/logo.png'

const Header = () => {
  return (
    <div className="max-w-7xl mx-auto border-b border-gray-400 pt-1.5 pb-0.5 px-3 rounded-md">
      <header className="h-30  md:h-26 flex flex-col justify-center  md:flex-row items-center md:justify-between">
       <div className='flex gap-1 items-center' >
        <NavLink to='/'>
        <img src={logo} alt='logo' className='w-[60px]' />
        <span className='text-lg text-gray-600 font-semibold cursor-pointer'>Shopmate</span>
        </NavLink>
       </div>
       <nav >
        
        <ul className='flex items-center  md:flex-row gap-8 md:gap-4 text-xl font-bold text-gray-600 cursor-pointer '>
         <NavLink to='/'>
          <li className='p-2 hover:bg-gray-300 rounded-md duration-300'>Home</li>
          </NavLink>
          
          <NavLink to='cart'>
          <li className='p-2 hover:bg-gray-300 rounded-md duration-300'>Cart</li>
         </NavLink>
        </ul>
       </nav>
       <div>
        <span className='text-xl text-gray-600 cursor-pointer'>Cart:2</span>
       </div>
      </header>
    </div>
  )
}

export default Header