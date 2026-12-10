
import cardLunch from "../img/cardValidation.jpeg"
import got from "../img/casajuegotronos.jpeg"
import mdlink from "../img/mdLinks.jpeg"
import enlace from "../img/enlace.png"
import github from "../img/github.png"
import node from "../img/node.png"
import javascript from "../img/javaScript.png"
import css3 from "../img/css-3.png"
import html from "../img/html-5.png"
import npm from "../img/desarrollo.png"
import jest from "../img/jest.png"
import fs from "../img/FS.webp"
import cli from "../img/cli.png"


const Extra = () => {

  return(
    <>
       <h2 className="title">PROYECTOS DE FORMACIÓN</h2>
      <div className="projectPrin columns">
        <div className="columnDescripcion">
          <p className="title">Md Links · CLI para validar enlaces en Markdown</p>
          <span className="projTag">Bootcamp Laboratoria · publicado en npm</span>
          <p className="textLeft">Herramienta de línea de comandos que encuentra y valida los enlaces de archivos Markdown.</p>
          <ul className="textLeft">
            <li>Lee archivos .md con el módulo fs de Node.js y extrae URL y texto de cada enlace.</li>
            <li>Valida cada enlace por HTTP y reporta estadísticas de enlaces activos y rotos.</li>
            <li>Pruebas unitarias con Jest; publicado como paquete npm (md-linksjdb).</li>
          </ul>
          <div className="textLeft">

            <img src={javascript} alt="JavaScript" className="iconsProj" title="JavaScript"/>
            <img src={node} alt="NodeJS" className="iconsProj" title="NodeJS"/>
            <img src={npm} alt="Npm" className="iconsProj" title="Npm"/>
            <img src={fs} alt="File System" className="iconsProj" title="File System"/>
            <img src={jest} alt="Test Jest" className="iconsProj"  title="Test Jest"/>
            <img src={cli} alt="CLI" className="iconsProj" title="CLI"/>
          

          </div>

            <div className="textLeft enlaces">
              <a href="https://github.com/Dahiana-moreno/DEV007-md-links" target="_blank" rel="noopener noreferrer" title="Visitar Repositorio"><img src={github} alt="Repositorio en GitHub" className="iconsProj"/></a>
              <a href="https://www.npmjs.com/package/md-linksjdb" target="_blank" rel="noopener noreferrer" title="Visitar Sitio"><img src={enlace} alt="Sitio web del proyecto" className="iconsProj"/></a>
             
            </div>
        </div>
        <div className="columnImg">
          <img src={mdlink} alt="Captura del proyecto" className="imgProjects" />
        </div>
      </div>

      <div className="projectPrin columns">
        <div className="columnDescripcion">
          <p className="title">Data Lovers · Explorador de Game of Thrones</p>
          <span className="projTag">Bootcamp Laboratoria</span>
          <p className="textLeft">Aplicación web para explorar los personajes de la serie.</p>
          <ul className="textLeft">
            <li>Filtros por casa y orden alfabético sin recargar la página.</li>
            <li>Construida a partir de historias de usuario.</li>
            <li>Pruebas unitarias con Jest.</li>
          </ul>
          <div className="textLeft">

            <img src={javascript} alt="JavaScript" className="iconsProj" title="JavaScript"/>
            <img src={html} alt="Html" className="iconsProj" title="Html"/>
            <img src={node} alt="NodeJs" className="iconsProj" title="NodeJs"/>
            <img src={jest} alt="Test Jest" className="iconsProj" title="Test Jest"/>
          </div>

            <div className="textLeft enlaces">
              <a href="https://github.com/Dahiana-moreno/DEV007-data-lovers" target="_blank" rel="noopener noreferrer" title="Visitar Repositorio" ><img src={github} alt="Repositorio en GitHub" className="iconsProj"/></a>
              <a href="https://dahiana-moreno.github.io/DEV007-data-lovers/src/index.html" target="_blank" rel="noopener noreferrer" title="Visitar Sitio"><img src={enlace} alt="Sitio web del proyecto" className="iconsProj"/></a>
             
            </div>
        </div>
        <div className="columnImg">
          <img src={got} alt="Captura del proyecto" className="imgProjects" />
        </div>
      </div>

      <div className="projectPrin columns">
        <div className="columnDescripcion">
          <p className="title">Card Validation · Validador de tarjetas</p>
          <span className="projTag">Bootcamp Laboratoria</span>
          <p className="textLeft">Validador de tarjetas de crédito basado en el algoritmo de Luhn.</p>
          <ul className="textLeft">
            <li>Valida el número y enmascara los dígitos para proteger el dato sensible.</li>
            <li>Pruebas unitarias con Jest de los métodos isValid y maskify.</li>
            <li>JavaScript puro, sin frameworks.</li>
          </ul>

          <div className="textLeft">
            <img src={javascript} alt="JavaScript" className="iconsProj" title="JavaScript"/>
            <img src={html} alt="Html" className="iconsProj" title="Html"/>
            <img src={node} alt="NodeJs" className="iconsProj" title="NodeJs"/>
            <img src={css3} alt="Css" className="iconsProj" title="Css"/>
            <img src={jest} alt="Test Jest" className="iconsProj" title="Test Jest"/>
          </div>


            <div className="textLeft enlaces">
              <a href="https://github.com/Dahiana-moreno/cardvalidation.github.io" target="_blank" rel="noopener noreferrer" title="Visitar Repositorio"><img src={github} alt="Repositorio en GitHub" className="iconsProj"/></a>
              <a href="https://dahiana-moreno.github.io/cardvalidation.github.io/src/index.html" target="_blank" rel="noopener noreferrer" title="Visitar Sitio"><img src={enlace} alt="Sitio web del proyecto" className="iconsProj"/></a>
             
            </div>
        </div>
        <div className="columnImg">
          <img src={cardLunch} alt="Captura del proyecto" className="imgProjects" />
        </div>
      </div>

    </>
  )
}
export default Extra;