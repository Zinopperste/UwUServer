import '../styles/admin.css';
export default function admin() {
    return (
        <div className="admin-page">
            <form className='form-admin' action="">
                <p>Nombre de usuario</p>
                <input className='admin-input' type="text" />
                <p>Contrasena</p>
                <input className='admin-input' type="password" />
                <br />
                <button className='formButton'>Acceder</button>
            </form>
        </div>
    );
}