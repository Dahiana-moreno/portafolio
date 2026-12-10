import "../css/navbar.css"
import "../css/home.css"
import Contact from "./contact.jsx"
import Carrusel from "./carrusel.jsx"
import Cvc from "../img/docs.png"
import github from "../img/github.png"
import linkelind from "../img/linkedin.png"
import rayo from "../img/destello.png"
import email from "../img/correo.png"
import enlaceIcon from "../img/enlace.png"
import whasapp from "../img/whatsapp.png"
import instagram from "../img/instagram.png"
import Projects from "./Projects.jsx"
import Extra from "./ExtraProject.jsx"

const Home = () => {


  return(
    <>
   <section id="about" className="fondo" >
  <div className="container home">
    <h5 className="contenido">FULL STACK SOFTWARE ENGINEER</h5>
    <h1 className="contenido">JULY BECERRA</h1>
    <div className="contenido cont">
      <p className="contenido">.NET · React · TypeScript · Integraciones empresariales</p>
    </div>
    <div className="contenido">   
      <a href="https://drive.google.com/file/d/1uXo7ib7bizDYuoTCH23kuNhUJ6-csdj7/view?usp=sharing" target="_blank" rel="noopener noreferrer" title="Haz clic para ver mi CV."><img src={Cvc} alt="Ver mi CV" className="social"/></a>  
        <a href="https://www.linkedin.com/in/july-dayana-becerra-moreno/" target="_blank" rel="noopener noreferrer"><img src={linkelind} alt="LinkedIn" className="social" title="Visita mi perfil de LinkedIn"/></a>
        <a href="https://github.com/Dahiana-moreno" target="_blank" rel="noopener noreferrer" title="Visita mi perfil de Github"><img src={github} alt="Github" className="social"/></a>
    
    </div>
  </div>
 
   </section>
    <Projects />

   <section id="skills">
   <div className="titulos">
   <span><h2 className="title">HABILIDADES</h2><h2 className="titlePrin">TECNOLÓGICAS</h2></span>

   </div>
        <div className="container">
          <div className="columns">
            <div className="skils">
              <div className="skilsPrinc">
              <img src="/tech/react.svg" alt="React" className="skillImg" />
              <h4 className="title2">Front-end</h4>
              </div>
              <div className="skillIcons">
                <img src="/tech/typescript.svg" alt="TypeScript" title="TypeScript" />
                <img src="/tech/react.svg" alt="React" title="React" />
                <img src="/tech/html5.svg" alt="HTML" title="HTML" />
                <img src="/tech/css3.svg" alt="CSS" title="CSS" />
              </div>
              <ul>
                <li className="lista">TypeScript.</li>
                <li className="lista">React.</li>
                <li className="lista">Zustand y TanStack Query.</li>
                <li className="lista">HTML y CSS.</li>
              </ul>
            </div>

            <div className="skils">
              <div className="skilsPrinc">
              <img src="/tech/csharp.svg" alt="C#" className="skillImg" />
              <h4 className="title2">Back-end</h4>
              </div>
              <div className="skillIcons">
                <img src="/tech/csharp.svg" alt="C#" title="C#" />
                <img src="/tech/dotnetcore.svg" alt=".NET" title=".NET" />
                <img src="/tech/nodejs.svg" alt="Node.js" title="Node.js" />
              </div>
              <ul>
                <li className="lista">C# / .NET.</li>
                <li className="lista">ASP.NET MVC.</li>
                <li className="lista">Node.js / Express.</li>
                <li className="lista">APIs REST.</li>
              </ul>
            </div>

            <div className="skils">
              <div className="skilsPrinc">
              <img src="/tech/microsoftsqlserver.svg" alt="SQL Server" className="skillImg" />
              <h4 className="title2">Bases de datos</h4>
              </div>
              <div className="skillIcons">
                <img src="/tech/microsoftsqlserver.svg" alt="SQL Server" title="SQL Server" />
                <img src="/tech/postgresql.svg" alt="PostgreSQL" title="PostgreSQL" />
                <img src="/tech/mysql.svg" alt="MySQL" title="MySQL" />
              </div>
              <ul>
                <li className="lista">SQL Server.</li>
                <li className="lista">PostgreSQL.</li>
                <li className="lista">MySQL.</li>
                <li className="lista">Procedimientos almacenados y vistas.</li>
              </ul>
            </div>

            <div className="skils">
              <div className="skilsPrinc">
              <img src={enlaceIcon} alt="Integraciones" className="skillImg" />
              <h4 className="title2">Integraciones</h4>
              </div>
              <ul>
                <li className="lista">MuleSoft (DataWeave).</li>
                <li className="lista">Microsoft Dynamics 365 CRM.</li>
                <li className="lista">APIs REST entre sistemas.</li>
                <li className="lista">Procesamiento asíncrono y reintentos.</li>
              </ul>
            </div>

            <div className="skils">
              <div className="skilsPrinc">
              <img src="/tech/git.svg" alt="Git" className="skillImg" />
              <h4 className="title2">Herramientas</h4>
              </div>
              <div className="skillIcons">
                <img src="/tech/git.svg" alt="Git" title="Git" />
                <img src="/tech/gitlab.svg" alt="GitLab" title="GitLab" />
                <img src="/tech/postman.svg" alt="Postman" title="Postman" />
              </div>
              <ul>
                <li className="lista">Git, GitHub y GitLab.</li>
                <li className="lista">Postman y Apidog.</li>
                <li className="lista">JMeter.</li>
                <li className="lista">IIS.</li>
              </ul>
            </div>
          </div>
        </div>
  
   </section>


   <section id="projects" className="espacio">
    {/*<div className="container">
      <div className="columns">
        <div className="column1 fondo2">
        <span><h4 className="contenido title">MIS</h4><h4 className="contenido titlePrin">PROYECTOS</h4></span>
        <div className="infoProjectsuu">
          <p>Visita los enlaces y conoce más sobre cada proyectos</p>
        </div>
        </div>
      
        <div className="contenedorProjects">
           
         
            <Carrusel />
            
            
          
        </div>
      </div>
    </div> */}
    <Extra />
   </section>


   <section className="espacio" id="contact">
   <h2 className="contEmail">Contacto<img src={rayo} alt="" className="social"/></h2>

    <div className="container">
      
      <div className="columns">
      <div className="column2">
        <h2>Trabajemos juntos en proyectos, envíame un correo electrónico</h2>
        <div className="contact">
          <Contact></Contact>
        </div>
      </div>
      <div className="columnContact">
       <div className="contactColumn">
        <div className="contEmail">
          <div className="imgContac">
            <img src={email} alt="" className="social"/>
          </div>
            <p className="pContac">Correo electrónico</p>
            <p><a href="mailto:dbecerradev@gmail.com" className="enlace">dbecerradev@gmail.com</a></p>
          <br />   
        </div>
        
        </div>
        <div className="contact1">
          <div className="imgContac">
          <a href="https://wa.me/573237086491?text=¡hola!%20me%20gustaria%20más%20información%20sobre%20sus%20servicios" target="_blank" className="enlace" title="Click y envíame un mensaje en WhatsApp."><img src={whasapp} alt="Whatsapp" className="social" /></a>
          </div>
        <p className="pContac">Whatsapp</p>
        </div>
        <div className="contact1">
          <div className="imgContac">
          <a href="https://www.instagram.com/daycode78" target="_blank" rel="noopener noreferrer" className="enlace" title="Escríbeme por Instagram"><img src={instagram} alt="Instagram" className="social" /></a>
          </div>
        <p className="pContac">Instagram</p>
        </div>
      </div> 
    </div>
    </div>
   </section>

  
   </>
  )
}
export default Home