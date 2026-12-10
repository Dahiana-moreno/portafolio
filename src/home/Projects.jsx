import gym from "../img/nfg.png"
import eventos from "../img/events.jpeg"
import enlace from "../img/enlace.png"
import github from "../img/github.png"
import react from "../img/react.png"
import node from "../img/node.png"
import mysql from "../img/mysql.png"
import javascript from "../img/javaScript.png"
import bootstrap from "../img/bootstrap.png"
import css from "../img/css-3.png"
import html from "../img/html-5.png"
import php from "../img/php.png"
import npm from "../img/desarrollo.png"
import express from "../img/expreesLogo.png"
import jwtTojken from "../img/jwtToken.png"
import postman from "../img/postman.png"
import vercel from "../img/vercel.png"
import sequelize from "../img/sequelize-logo.png"
import firestoreImg from "../img/firestore.png"
import viteJs from "../img/vitejs.webp"
const Projects = () => {

  return(
    <>
      <h2 className="title">PROYECTOS</h2>
      <div className=" columns projectPrin">
        <div className="columnDescripcion">
          <p className="title">NFG Gym · Plataforma de gestión para gimnasios</p>
          <span className="projTag">Proyecto personal · en desarrollo</span>
          <p className="textLeft">Aplicación web full stack para administrar usuarios, membresías y eventos de un gimnasio.</p>
          <ul className="textLeft">
            <li>Autenticación con JWT y contraseñas cifradas con bcrypt; roles admin y usuario con rutas protegidas.</li>
            <li>API REST en Node.js y Express con Sequelize sobre MySQL, separada del frontend en React.</li>
            <li>Panel de administración para membresías y clientes, y CRUD de eventos para cada usuario.</li>
          </ul>
          <div className="textLeft">

            <img src={react} alt="React" className="iconsProj" title="React"/>
            <img src={javascript} alt="JavaScript" className="iconsProj" title="JavaScript"/>
            <img src={bootstrap} alt="Bootstrap" className="iconsProj" title="Bootstrap"/>
            <img src={html} alt="Html" className="iconsProj" title="Html"/>
            <img src={express} alt="ExpressJs" className="iconsProj" title="ExpressJs"/>
            <img src={node} alt="NodeJs" className="iconsProj" title="NodeJs"/>
            <img src={mysql} alt="MySql" className="iconsProj" title="MySql"/>
            <img src={sequelize} alt="Sequelize" className="iconsProj" title="Sequelize"/>
            <img src={vercel} alt="Vercel" className="iconsProj" title="Vercel"/>
            <img src={postman} alt="Postman" className="iconsProj" title="Postman"/>
            <img src={jwtTojken} alt="JSON Web Tokens" className="iconsProj" title="JSON Web Tokens"/>
            <img src={firestoreImg} alt="Firestore" className="iconsProj" title="Firestore"/>
            <img src={viteJs} alt="ViteJs" className="iconsProj" title="ViteJs"/>

          </div>


            <div className="textLeft enlaces">
              <a href="https://github.com/Dahiana-moreno/webSite-Gym" target="_blank" rel="noopener noreferrer" title="Visitar Repositorio"><img src={github} alt="Repositorio en GitHub" className="iconsProj"/></a>
              <a href="https://nfcgym.vercel.app/" title="Visitar Sitio"><img src={enlace} alt="Sitio web del proyecto" className="iconsProj"/></a>
             
            </div>
        </div>
        <div className="columnImg">
          <img src={gym} alt="Captura del proyecto" className="imgProjects" />
        </div>
      </div>

      <div className="projectPrin columns">
        <div className="columnDescripcion">
          <p className="title">City Events Manager</p>
          <span className="projTag">Proyecto universitario · Corporación Universitaria Remington</span>
          <p className="textLeft">Plataforma para publicar y gestionar los eventos de una ciudad.</p>
          <ul className="textLeft">
            <li>Consulta pública de eventos; crear, editar y eliminar requiere autenticación.</li>
            <li>Backend en PHP con MySQL e imágenes almacenadas en Firestore.</li>
            <li>Interfaz en JavaScript, desplegada en Railway.</li>
          </ul>
          <div className="textLeft">

            <img src={javascript} alt="JavaScript" className="iconsProj" title="JavaScript"/>
            <img src={bootstrap} alt="bootstrap" className="iconsProj" title="bootstrap"/>
            <img src={html} alt="Html" className="iconsProj" title="Html"/>
            <img src={mysql} alt="MySql" className="iconsProj" title="MySql"/>
            <img src={jwtTojken} alt="JSON Web Tokens" className="iconsProj" title="JSON Web Tokens"/>
            <img src={firestoreImg} alt="Firestore" className="iconsProj" title="Firestore"/>
            <img src={php} alt="Php" className="iconsProj" title="Php"/>

          </div>

            <div className="textLeft enlaces">
              <a href="https://github.com/Dahiana-moreno/EventosBuga" title="Visitar Repositorio" target="_blank" rel="noopener noreferrer"><img src={github} alt="Repositorio en GitHub" className="iconsProj"/></a>
              <a href="https://capable-reprieve-production.up.railway.app/seguridad/vista1.php" target="_blank" rel="noopener noreferrer" title="Visitar Sitio"><img src={enlace} alt="Sitio web del proyecto" className="iconsProj"/></a>
             
            </div>
        </div>
        <div className="columnImg">
          <img src={eventos} alt="Captura del proyecto" className="imgProjects" />
        </div>
      </div>

    
    </>
  )
}
export default Projects