import React from 'react'
import Pagehero from './pagecomponents/Pagehero'
import Contactcards from './pagecomponents/Contactcards'
import ContactSection from './pagecomponents/ContactSection'
import Pagefooter from './pagecomponents/Pagefooter'


function Contact() {
  return (
  <>
      <div>
        <Pagehero />

        <div className='flex flex-wrap justify-center items-center gap-4 max-sm:mt-0' >
          <Contactcards
            imgsrc='/Icons/icons8-location-50.png'
            text="House #5, Street Number #98,"
            text2='brasilia- 70000-000, Brazil.'
            
          />
          <Contactcards
            imgsrc='/Icons/icons8-email-64.png'
            text="info@exmple.com"
            text2='info@exmple.com'
          />
          <Contactcards
            imgsrc='/Icons/icons8-phone-call-48.png'
            text="+208-666-01112"
            text2='+208-666-01112'          />
        </div>

          <ContactSection />
          <Pagefooter />
        </div>
      </>
      )
}

      export default Contact