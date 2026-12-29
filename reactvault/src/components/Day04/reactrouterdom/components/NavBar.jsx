import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <>
    <header>
    <div className="bg-black text-white flex justify-between items-center p-2">
      <div className="mx-15">
       Logo
    </div>
    
    <div className="mx-15 flex gap-15">

       <Link to="/day-04/react-router-dom">Home</Link>
       <Link to="/day-04/react-router-dom/student">Student</Link>
       <Link to="/day-04/react-router-dom/about">About</Link>
       <Link to="/day-04/react-router-dom/contact">Contact</Link>
       <Link to="/day-04/react-router-dom/login">Login</Link>
        
      </div>

    </div>

    </header>
    
    
    </>
  )
}

export default NavBar