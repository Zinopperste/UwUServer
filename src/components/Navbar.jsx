import LogoUwUServer from '../assets/LogoUwUServer2.png';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import SearchIcon from '@mui/icons-material/Search';
import BasicModal from './BasicModal.jsx';

export function Navbar() {
  return (
    <nav className="navbar">
      <a href=""><img className='logo' src={LogoUwUServer} alt="Logo del Servidor" /></a>
      <a href=""><SearchIcon className="search-icon" fontSize='large' alt="Icono de Busqueda" /></a>
      <a href=""><AccountCircleIcon className="user-icon" fontSize='large' alt="Foto Usuario" /></a>
    </nav>
  );
}

export function NavbarAdmin() {
  return (
    <nav className="navbar logged">
      <a href=""><img className='logo' src={LogoUwUServer} alt="Logo del Servidor" /></a>
      <BasicModal IconType='add'/>
      <a href=""><SearchIcon className="search-icon" fontSize='large' alt="Icono de Busqueda" /></a>
      <a href=""><AccountCircleIcon className="user-icon" fontSize='large' alt="Foto Usuario" /></a>
    </nav>
  );
}