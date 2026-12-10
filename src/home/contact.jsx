import React, { useRef } from "react";
//import { useForm, SubmitHandler} from "react-hook-form"
import emailjs from '@emailjs/browser';

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_vc472mv', 'template_h5qfpkn', form.current, {
        publicKey: 'QMmXCF9_ayIGnL2Ax',
      })
      .then(
        () => {
          alert('¡Mensaje enviado con exito!');
          form.current.reset(); // Borra los datos del formulario


        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );
  };

  return (
    <>
    <form ref={form} onSubmit={sendEmail}>
      <div className="columns">
          <div className="column1">
            <div className="form-group">
              <label htmlFor="name">Nombre</label>
              <input 
                type="text"
                name="user_name"
                required
              />
            </div>
          </div>
          <div className="column2">
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input 
                type="email"
                name="user_email"
                required        
              />
            </div>
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="message">Mensaje</label>
          <textarea 
            name="message"          
            required 
          />
        </div>
        <button type="submit" className="btn-form">Enviar Mensaje</button>
      </form>
    </>
  );
};
export default Contact;