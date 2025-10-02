import React from 'react';
import facebookImg from "../../assets/facebook.png"
import linkedinImg from "../../assets/linkedin.png"
import twitterImg from "../../assets/twitter.png"
import emailImg from "../../assets/email.png"
import Container from "../Container/Container"


const Footer = () => {
    return (
        
            <div className='bg-black'>
                <Container>
                <footer className="footer sm:footer-horizontal bg-black text-neutral-content grid-rows-2 p-10 flex justify-between">
                    <nav>
                        <h6 className="footer-title text-white text-2xl">CS — Ticket System</h6>
                        <br></br>
                        <p className='text-[#a1a1aa]'>Lorem Ipsum is simply dummy text of the<br></br> printing and typesetting industry. Lorem<br></br> Ipsum has been the industry's standard<br></br> dummy text ever since the 1500s, when an<br></br> unknown printer took a galley of type and<br></br> scrambled it to make a type specimen book.</p>
                    </nav>

                    <nav>
                        <h6 className="footer-title text-white text-2xl">Company</h6>
                        <br></br>
                        <a className="link link-hover text-[#a1a1aa]">About Us</a>
                        <br></br>
                        <br></br>
                        <a className="link link-hover text-[#a1a1aa]">Our Mission</a>
                        <br></br>
                        <br></br>
                        <a className="link link-hover text-[#a1a1aa]">Contact Saled</a>
                    </nav>

                    <nav>
                        <h6 className="footer-title text-white text-2xl">Services</h6>
                        <br></br>
                        <a className="link link-hover text-[#a1a1aa]">Products & Services</a>
                        <br></br>
                        <br></br>
                        <a className="link link-hover text-[#a1a1aa]">Customer Stories</a>
                        <br></br>
                        <br></br>
                        <a className="link link-hover text-[#a1a1aa]">Download Apps</a>

                    </nav>
                    <nav>
                        <h6 className="footer-title text-white text-2xl">Information</h6>
                        <br></br>
                        <a className="link link-hover text-[#a1a1aa]">Privacy Policy</a>
                        <br></br>
                        <br></br>
                        <a className="link link-hover text-[#a1a1aa]">Terms & Conditions</a>
                        <br></br>
                        <br></br>
                        <a className="link link-hover text-[#a1a1aa]">Join Us</a>

                    </nav>
                    <nav>
                        <h6 className="footer-title text-white text-2xl">Social Links</h6>
                        <br></br>
                        <div className='flex'><img src={facebookImg} alt="" /><h2 className="text-[#a1a1aa]">@CS — Ticket System</h2></div>
                        <br></br>    
                        <div className='flex'><img src={linkedinImg} alt="" /><h2 className="text-[#a1a1aa]">@CS — Ticket System</h2></div>  
                        <br></br>  
                        <div className='flex'><img src={twitterImg} alt="" /><h2 className="text-[#a1a1aa]">@CS — Ticket System</h2></div>
                        <br></br>    
                        <div className='flex'><img src={emailImg} alt="" /><h2 className="text-[#a1a1aa]">support@cst.com</h2></div> 
                    </nav>   
                </footer>
                </Container>
                <hr></hr>
                <p className='text-white text-center'>© 2025 CS — Ticket System. All rights reserved.</p>
                <br></br>
            
        </div>
    );
};

export default Footer;