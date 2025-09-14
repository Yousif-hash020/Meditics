import React from 'react'
import Scards from './pagecomponents/Scards'
import { FaHeart } from "react-icons/fa";
import Pagehero from './pagecomponents/Pagehero';
import Pagefooter from './pagecomponents/Pagefooter';
import InfiniteMarqueeTailwind from './pagecomponents/InfiniteMarqueeTailwind.';
function Service() {
  return (
    <>

      <Pagehero />

      <div className='flex flex-wrap justify-center items-center'>
        <Scards
          id='1'
          imgSrc="/Imgs/service-1.jpg"
          icon={FaHeart}
          title="Clinical Pathology"
          text="Clinical pathology involves the analysis of blood, urine, and tissues"
        />
        <Scards
          id='2'
          imgSrc="/Imgs/service-2.jpg"
          icon={FaHeart}
          title="Histopathology"
          text="Histopathology examines tissue samples under a microscope to detect"
        />
        <Scards
          id='3'
          imgSrc="/Imgs/service-3.jpg"
          icon={FaHeart}
          title="Biochemistry"
          text="Biochemistry tests measure chemical in blood and body fluids, helping"
        />
      </div>
      <div className='flex flex-wrap justify-center items-center'>
        <Scards
          id='4'
          imgSrc="/Imgs/service-4.jpg"
          icon={FaHeart}
          title="Hematology (Blood Tests)"
          text="Hematology tests analyze blood components to detect anemia, infections"
        />
        <Scards
          id='5'
          imgSrc="/Imgs/service-5.jpg"
          icon={FaHeart}
          title="Urine & Stool Analysis"
          text="Urine and stool analysis help detect infections, digestive issues, kidney problems,"
        />
        <Scards
          id='6'
          imgSrc="/Imgs/service-6.jpg"
          icon={FaHeart}
          title="Hemoglobin (Hb)"
          text="Hemoglobin (Hb) is a vital protein in red blood cells that carries oxygen throughout"
        />
      </div>

      <InfiniteMarqueeTailwind />

      <Pagefooter />
    </>
  )
}

export default Service