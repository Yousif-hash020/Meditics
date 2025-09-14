import React from 'react'
import Teamcards from './pagecomponents/Teamcards'
import Pagehero from './pagecomponents/Pagehero'
import Pagefooter from './pagecomponents/Pagefooter'

function Team() {
  return (
    <>

      <div className='flex flex-wrap justify-center items-center'>

        <Pagehero />


        <Teamcards
          id="1"
          imgSrc="/Imgs/team-member-1.jpg"
          title="Dr. Sohel Islam"
          text="Chief Pathologist"
        />
        <Teamcards
          id="2"
          imgSrc="/Imgs/team-member-2.jpg"
          title="Dr. Tanvir Alam"
          text="Consultant Pathologist"
        />
        <Teamcards
          id="3"
          imgSrc="/Imgs/team-member-3.jpg"
          title="Dr. Nafisa Rahman"
          text="Family Physician"
        />
      </div>

      <div className='flex flex-wrap justify-center items-center mb-20'>

        <Teamcards
          id="4"
          imgSrc="/Imgs/team-member-4.jpg"
          title="Dr. Tania Akter"
          text="Physician"
        />
        <Teamcards
          id="5"
          imgSrc="/Imgs/team-member-5.jpg"
          title="Dr. Sumiya Ahmed"
          text="Women’s Health Specialist"
        />
        <Teamcards
          id="6"
          imgSrc="/Imgs/team-member-6.jpg"
          title="Dr. Arif Hossain"
          text="Online Consultation Expert"
        />
      </div>

      <Pagefooter />


    </>
  )
}

export default Team