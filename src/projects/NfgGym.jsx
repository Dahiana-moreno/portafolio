import prinNfg from '../img/prinNfg.png'
import dasGym from '../img/dashNfg.png'
import contactGym from '../img/gymContact.png'
import dashClientesGym from '../img/gymDashboard.png';
import loginGym from '../img/gymLogin.png';
import perfilGym from '../img/gymPerfil.png'
import productsGym from '../img/gymProducts.png'
import nfg from '../img/nfg.png'
import eventsGym from '../img/gymEvents.png'
import misEventsGym from '../img/gymMisEvents.png'

const ProjectGym = () => { 

  return (
    <>  
     <h1>Sitio web para gimnasios</h1>
    <div className='columns'>
    <div className="columnImg">

     
      <img src={nfg} alt="Prin" className='imgGym'/>
      </div>
      <div className='columnDescripcion'>
        <h4 className='descripProject'>Descripcion</h4>
        <p>El proyecto del gimnasio es una plataforma integral diseñada para facilitar la gestión de todas las operaciones de un gimnasio. Actualmente en desarrollo.</p>
      </div>

      
      <div className='columns'>
        <div className='column3'>
          <h5 className='decorationText'>Caracteristicas y funcionalidades:</h5>
          <ul className='listaProjects'>
            <li><span className='fontWeigth'>Paguina Principal: </span>Información del gimnasio, tipos de entrenamientos, años de experiencia y contacto.</li>
            <li><span className='fontWeigth'>Dashboard de Clientes: </span>Gestión de clientes registrados (activos e inactivos).</li>
            <li><span className='fontWeigth'>Loguin y Registro: </span>Autenticación de usuarios.</li>
            <li><span className='fontWeigth'>Perfil de usuario: </span>Perfil personalizable.</li>
            <li><span className='fontWeigth'>Pagina de Eventos: </span>Creación y visualización de eventos.</li>
            <li><span className='fontWeigth'>Pagina de Productos: </span>Visualización de productos y precios.</li>
          </ul>
        </div>
        
        <div className='column3'>
          <h5 className='decorationText'>Tecnologias</h5>
          <ul className='listaProjects'>
            <div>
            <li><span className='fontWeigth'>Frontend: </span>React, Bootstrap, Css, HTML.</li>
            <li><span className='fontWeigth'>Backend: </span>Node.js, Express,</li>
            <li><span className='fontWeigth'>Base de datos: </span>Mysql</li>
            <li><span className='fontWeigth'>Autenticacion: </span>JWT (JSON Wb Tokens)</li>
            <li><span className='fontWeigth'>Otros: </span>Vercel, Postman, Git</li>
            </div>
          </ul>
        </div>
      </div>
      </div>
      <div className="capturasProjects">
        <h3>Capturas de pantalla</h3>
        <div className="columns">
          <div className="column3">
          <li><span className='fontWeigth'>Pagina Principal: </span>Presenta la información esencial del gimnasio, incluyendo los tipos de entrenamientos disponibles, los años de experiencia y la trayectoria del gimnasio, además de una sección de contacto para consultas.</li>
            <img src={prinNfg} alt="Principal" className='imgGym'/>

          </div>

          <div className="column3">
          <li><span className='fontWeigth'>pagina de Login y Registro: </span>Funcionalidades completas de autenticación para nuevos usuarios y usuarios existentes. </li>
            <img src={loginGym} alt="" className='imgGym'/>

            <li><span className='fontWeigth'>: </span> </li>

           <h6>pagina de Login y Registro</h6>
           <p>Funcionalidades completas de autenticación para nuevos usuarios y usuarios existentes.</p>
            <img src={dasGym} alt="dashboard" className='imgGym'/>
            
            <li><span className='fontWeigth'>Página de Productos: </span>Muestra los productos disponibles en el gimnasio junto con sus precios, permitiendo a los usuarios conocer las ofertas del gimnasio.</li>
            <img src={productsGym} alt="" className='imgGym'/>
            
          </div>
         
          <div className="column3"> 
           <li><span className='fontWeigth'>Dashboard de Clientes : </span>  Permite la administración de los clientes del gimnasio, mostrando una lista de clientes activos e inactivos.</li>
            <img src={dashClientesGym} alt="" className='imgGym'/>

          </div>
      
          <div className="column3">
          <li><span className='fontWeigth'>Perfil de Usuario: </span> Cada usuario tiene un perfil personalizable donde puede actualizar su información.</li>
            <img src={perfilGym} alt="" className='imgGym'/>

          </div>
          <div className="column3">
          <li><span className='fontWeigth'>Página de Mis Eventos: </span> Los usuarios pueden crear y ver eventos, facilitando la organización y participación en actividades del gimnasio.</li>
            <img src={misEventsGym} alt="" className='imgGym'/>
            <li><span className='fontWeigth'>Página de Eventos: </span> Los usuarios pueden ver eventos de la comunidad y sus propios eventos creados.</li>

            <img src={eventsGym} alt="" className='imgGym'/>

          </div>
          
        </div>
      </div>

    </>
  )
}
export default ProjectGym;