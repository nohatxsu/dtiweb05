import Navbar from '../components/Navbar'
import profile from '../assets/profile.png'
import { FaLinkedinIn } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import img1 from '../assets/img1.png'
import img2 from '../assets/img2.png'
import img3 from '../assets/img3.png'
import img4 from '../assets/img4.png'
import img5 from '../assets/img5.png'
import img6 from '../assets/img6.png'
import img7 from '../assets/img7.png'
import img8 from '../assets/img8.png'
import img9 from '../assets/img9.png'

export default function Home() {
  const hc = { color: "yellow" }

  return (
    <>
      <Navbar hc={hc} />

      <div className="flex items-center justify-center mt-20">
        {/* ทางซ้าย */}
        <div className="text-white mr-20">
          <h1 style={{ fontfamily: 'Lora' }} className="text-3xl">Frontend Web</h1>
          <h1 style={{ fontfamily: 'Lora' }} className="text-3xl">Developer !</h1>
          <br />
          <span>Hi, I'm A SAU. A passionate Front-end</span>
          <br />
          <span>Web developer based in Thailand.</span>

          <div className="flex mt-5">
            <FaLinkedinIn className="mr-2 text-4xl bg-white text-black p-2 rounded-4xl" />
            <FaGithub className="ml-2 text-4xl" />
          </div>
        </div>

        {/* ทางขวา */}
        <div className="ml-20">
          <img className="w-50" src={profile} alt="profile" />
        </div>
      
        <div className="flex items-center justify-center mt-20">
          <h1 className="text-2xl text-white">My Tech Stack</h1>
        </div>

        <div className="flex items-center justify-center mt-10">
          <img className="w-30" src={img1} alt="profile" />
          <img className="w-30" src={img2} alt="profile" />
          <img className="w-30" src={img3} alt="profile" />
          <img className="w-30" src={img4} alt="profile" />
          <img className="w-30" src={img5} alt="profile" />
          <img className="w-30" src={img6} alt="profile" />
          <img className="w-30" src={img7} alt="profile" />
          <img className="w-30" src={img8} alt="profile" />
          <img className="w-30" src={img9} alt="profile" />
        </div>
        
      </div>
    </>
  )
}
