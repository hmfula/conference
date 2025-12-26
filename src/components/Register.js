import { useRef } from "react";
import { useState } from 'react';
import Confirmation from "./Confirmation";

export default function Register() {
  const emailRef = useRef(null);
  const [confirmation, setConfirmation] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
   
    setConfirmation(!confirmation)
  
 
  }

  return (
    <div className="container">
      <h1>Register to attend this year's Kwacha Conference</h1>
      <p>
        Make sure to grab your spot for this year's conference! We love
        technology and consistently work towards being the premier provider of
        technology solutions and events that connect the world.
      </p>
      <form onSubmit={handleSubmit}>
        <label>
          Email:
          <input type="text" name="email" ref={emailRef} />
        </label>
        <input type="submit" value="Submit" />
        {
        confirmation && <Confirmation/>
          

        }
       
      </form>
    </div>
  );
}
