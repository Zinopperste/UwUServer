import DefaultVideo from '../assets/images.png';
import '../styles/videoContainer.css';
import { adminLogged } from '../App.jsx';
import BasicModal from './BasicModal.jsx';

export function VideoContainer() {
    return (
        <>
            {adminLogged ? <VideoContainerAdmin /> : <VideoContainerUser />}
        </>
    );
    
}

function VideoContainerUser() {
    return (
        <div className="video-container">
            <img src={DefaultVideo} alt="Imagen del video" />
            <h2>Nombre del video</h2>
            <p>Descripcion del video</p>
        </div> 
    );
}
function VideoContainerAdmin() {
    return (
        <div className="video-container logged">
            <div className="admin-icons">
                <BasicModal IconType='edit' />
                <BasicModal IconType='delete' />
            </div>
            <img src={DefaultVideo} alt="Imagen del video" />
            <h2>Nombre del video</h2>
            <p>Descripcion del video</p>
        </div>
    );
}