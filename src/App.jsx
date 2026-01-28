import React, {useState} from 'react';
import Navbar from './components/Navbar/Navbar';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home/Home';
import Video from './pages/Video/Video';

const app = () => {

  const [sidebar,setSidebar] = useState(true);

  return(
     <div>
    <Navbar setSidebar={setSidebar}/>
    <Routes>  
      <Route path='/' element={<Home sidebar={sidebar} />} />
      <Route path='/video/:categorId/:videoId' element={<Video/>}/>
    </Routes>
  </div>
  )
}
export default app;