import { useState } from 'react';
import { HashLink as Link } from 'react-router-hash-link';

const Navbar = () => {
 const [isOpen, setIsOpen] = useState(false);

 const toggleMenu = () => {
  setIsOpen(!isOpen);
 };
return(
  <nav className="navbar nav-container">
      <Link to="/" className='nav-logo'> July.</Link>
      <div className="menu-toggle" onClick={toggleMenu}>
          &#9776;
        </div>
      <div className={`nav-links ${isOpen ? 'open' : ''}`}>
      <Link smooth to="/#about">SOBRE MÍ</Link>
      <Link smooth to="/#skills">HABILIDADES</Link>
      <Link smooth to="/#projects">PROYECTOS</Link>
      <Link smooth to="/#contact">CONTACTO</Link>
</div>
 
    </nav>
)

}
export default Navbar