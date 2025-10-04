import React from "react";
import "./Home.css"
function Home(){
    return(
//      Home Page
        <div className="Home_page">
{/*         Company Logos Section                      */}
            <div className="Companylogos">
                <a href="https://kavmaships.com/"><img src="/kavma_company_logo.png" width="150px" height="80px"/></a>
                <a href="https://mtmaritime.com/"><img src="/mtm_company_logo.png" width="140px" height="80px"/></a>
                <a href="https://www.angloeastern.com/"><img src="/anglo_company_logo.png" width="140px" height="100px"/ ></a>
                <a href="https://www.vrmaritime.net/"><img src="/vr_company_logo.jpeg" width="140px" height="100px"/></a>
            </div>
{/*         Display Section                            */}
            <div className="Display">
            <h1>Welcome to MarineJobs</h1>
            <p>Find your dream job on hire top talent easily.</p>
            </div>
{/*         Social Links Section                        */}
            <div className="Social-Links">
                <a href=""><img src="googleplay.png" width="70px"/></a>
                <a href="https://www.linkedin.com/in/sneha-sharma-b63220257/"><img src="Linkedin.gif" width="100px"/> </a>               
                <a href="https://www.instagram.com/renu_oninsta?utm_source=qr&igsh=enU5NW9jcHlianJl "><img src="instagram.png" width="70px"/ ></a>
                <a href="https://www.facebook.com/share/17G6sSm6bE/"><img src="facebook.png" width="100px"/> </a>          
                </div>
        </div>
    );
}

export default Home;