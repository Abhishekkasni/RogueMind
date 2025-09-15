import { useEffect, useState } from 'react';
import './App.css'
import { useDispatch } from 'react-redux';
import authService from './appwrite/auth';
import { login, logout } from './store/authSlice';
import { Header,Footer } from './components';
import { Outlet } from 'react-router';

function App() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    authService.currentUser()
    .then((userData)=>{
      if(userData){
        dispatch(login(userData));
      } else {
        dispatch(logout());
      }
    })
    .finally(
      ()=>{
        setLoading(false);
      }
    );
  }, []);

  return !loading ? (
    <>
      <div className='text-6xl min-h-screen text-[white] bg-[#121212] p-8 text-center font-extrabold flex flex-wrap content-between'>
        <div className='w-full block'>
          <Header/>
          <main>
            Todo: <Outlet/>
          </main>
          <Footer/>
        </div>
      </div>
    </>

  ) 
  : 
  (
    <div className='text-6xl min-h-screen bg-[#121212] text-center font-extrabold p-4 flex justify-center items-center'> 
      <img className='h-full' src="rogue_mind_chatgpt_02 logo edited.png" alt="loading..." />
    </div>
  );
}

export default App
