import React from 'react'
import {LogoutBtn,Logo,Container} from '../index'
import { useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router'
function Header() {
  const authStatus = useSelector((state)=>state.auth.status);
  const navigate = useNavigate();
    const navItems = [
    {
      name: 'Home',
      slug: "/",
      active: true
    }, 
    {
      name: "Login",
      slug: "/login",
      active: !authStatus,
  },
  {
      name: "Signup",
      slug: "/signup",
      active: !authStatus,
  },
  {
      name: "All Posts",
      slug: "/all-posts",
      active: authStatus,
  },
  {
      name: "Add Post",
      slug: "/add-post",
      active: authStatus,
  },
  ]

  return (
    <Header classname="py-3 shadow bg-[#1E1E1E]">
      <Container>
        <div>
          <Link to="/">
            <Logo />
          </Link>
        </div>
        <nav className='flex'>
          <ul className='flex ml-auto'>  
            {navItems.map((item, index)=> item.active && (
              <li key={index} className='text-white hover:text-gray-400'>
                <Link to={item.slug}>{item.name}</Link>
              </li>
            ))}
            {authStatus && <li><LogoutBtn onClick={()=>{  
              navigate('/login');
            }} /></li>}
          </ul>
        </nav>
      </Container>
    </Header>
  )
}

export default Header