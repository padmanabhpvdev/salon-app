import { useEffect, useState } from "react";
import Video from "./assets/video.mp4";
import './MainPage.css';
import { FaAngleRight, FaAnglesDown, FaArrowDown, FaEnvelope, FaInstagram } from "react-icons/fa6";
import { FaMapMarker, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
// import services from "./services";
export default function MainPage(){
    const [service]=useState([
    {
        id:1,
        title:"Hair Styling",
        description:"Professional haircuts, styling and transformations tailored to your personality",
        img:'https://img.freepik.com/free-photo/professional-barber-working-with-client-hairdressing-salon-styling-beard-with-trimmer_613910-18293.jpg?semt=ais_hybrid&w=740&q=80'
    },
    {
        id:2,
        title:"Hair Coloring",
        description:"Expert hair coloring, balayage, highlights and custom color treatments",
        img:'https://i.pinimg.com/474x/a0/e6/1e/a0e61e45069c9fbd807b14c53ae63451.jpg'
    },
    {
        id:3,
        title:"Hair Treatments",
        description:"Nourishing treatments for damaged hair, keratin and deep conditioning",
        img:'https://img.freepik.com/free-photo/beautiful-hair-process-keratin-treatment_23-2149332441.jpg?semt=ais_hybrid&w=740&q=80'
    },
    {
        id:4,
        title:"Nail Services",
        description:"Manicures, pedicures, nail art, and gel extensions in the latest trends",
        img:'https://fivestarnailsandspa.com/wp-content/uploads/2021/10/natural-nail-care-nailed-main.jpg'
    }
    ]);
    return(
        <>
            <div className="video-container" id="#">
                <video src={Video} autoPlay muted loop playsInline className="bg-video"></video>
                <div className="video-overlay"></div>
                <div className="video-content">
                    <div className="navbar-actions">
                        <h2 style={{color:"white",fontSize:'2rem',textShadow:'0 5px 15px rgba(0, 0, 0, 0.3)',textTransform:'uppercase'}}><em>Let's make your style more<br/> different</em></h2>
                        <a href="/user">Book Now <FaAngleRight style={{marginBottom:"-2px"}}/></a><br />
                        <span className="scrollbar">Scroll to view <FaAnglesDown style={{marginBottom:"-3px"}}/></span>
                    </div>
                </div>
            </div>
            <section className="container" id="about">
                <div className="left-section">
                    <img src="https://www.knksalon.in/assets-admin/upload/category_service/6595410e1a466.webp" alt="Shaving" />
                </div>
                <div className="right-section">
                    <h1>Welcome to MySalon</h1>
                    <p className="section-description">
                        Step into an oasis of beauty and relaxation. At MySalon, we believe every individual deserves 
                        to feel confident and beautiful. Our expert team combines cutting-edge techniques with personalized 
                        care to bring out your unique beauty.
                    </p>
                    <div className="status-cards">
                        <div className="status">
                            <h2>100+</h2>
                            <span>Happy Clients</span>
                        </div>
                        <div className="status">
                            <h2>5+</h2>
                            <span>Expert Stylists</span>
                        </div>
                        <div className="status">
                            <h2>10+</h2>
                            <span>Years of Experience</span>
                        </div>
                    </div>
                </div>
            </section>
            <section className="" id="services">
                <h2 className="text-center fw-2">Our Services</h2><br />
                <div className="cards-container">
                    {service.map(servic=>(
                        <div className="service-card text-center" key={servic.id}>
                            <img src={servic.img} alt={servic.title} width="200" height="200"/>
                            <h3>{servic.title}</h3>
                            <p>{servic.description}</p>
                            <div className="navbar-actions">
                                <a href="/user">Book Now <FaAngleRight style={{marginBottom:"-2px"}}/></a><br />
                            </div>
                        </div>
                    ))}
                </div>
            </section>
            <section id="contact" className="">
                <h2 className="text-center fw-2">Contact Us</h2>
                <div className="container">
                    <div className="left-section">
                        <div className="inner-container">
                            <span><FaMapMarkerAlt style={{color:'tomato',fontSize:'1.3rem'}}/> <b style={{fontSize:"1.3rem"}}>  Department of Computer Science, Karyavattom</b></span><br />
                            <span><FaEnvelope style={{color:'tomato',fontSize:'1.3rem',marginBottom:"-2px"}}/> <b style={{fontSize:"1.3rem"}}>  mysalon100@gmail.com</b></span><br />
                            <span><FaPhoneAlt style={{color:'tomato',fontSize:'1.3rem'}}/> <b style={{fontSize:"1.3rem"}}>  +91 0000 0000 00</b></span><br />
                            <span><FaInstagram style={{color:'tomato',fontSize:'1.3rem'}}/> <b style={{fontSize:"1.3rem"}}>  _mysalon.tvm</b></span>
                        </div>
                    </div>
                    <div className="right-section">
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d986.3314518799284!2d76.88572359417036!3d8.564636821405179!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05bee2f4878db5%3A0x44f9cf2f3f7bcd8f!2sDepartment%20of%20Computer%20Science%2C%20University%20of%20Kerala!5e0!3m2!1sen!2sin!4v1766677443814!5m2!1sen!2sin" width="600" height="300"  loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                    </div>
                </div>
            </section>
        </>
    )
}