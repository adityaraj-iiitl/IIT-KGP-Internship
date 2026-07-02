import {Link} from 'react-router-dom'

export default function Footer()
{
    return(
        <>
        <hr />
         <div className="container">
            <div className="row">
                <div className="col-lg-3 border-end">
                  <h5>
                    About
                  </h5>
                  <p>
                    Dedicated to sharing the timeless teachings of Lord Sri Krishna through devotion, spiritual wisdom, kirtan, and selfless service. Our mission is to inspire peace, compassion, and God-conscious living for all.
                  </p>
                </div>
        
                
                <div className="col-lg-3 border-end">
                    <h5>Quick Links</h5>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/buy">Buy</Link></li>
                        <li><Link to="/vaishnavsong">Vaishnav Songs</Link></li>
                        <li><Link to="/bg">Bhagwad Gita</Link></li>
                    </ul>
                </div>
         
                <div className="col-lg-3 border-end">
                    <h5>Temple Timings</h5>

                  <ul>
                    <li>
                        <b>Mornineg Darshan: </b> 4:30 AM - 12:30 PM
                    </li>
                    <li>
                        <b>Evening Darshan: </b> 4:30 PM - 8:30 PM  
                    </li>
                    <li>
                        <b>Mangaela Aarti: </b> 4:30 AM
                    </li>
                    <li>
                        <b>Sandhya Aarti: </b> 6:30 PM
                    </li>
                  </ul>
                </div>
          
            
                <div className="col-lg-3">
                    <h5>Contact us </h5>
                    <p>Email: info@harekrishna.com</p>
                </div>        
            </div>
         </div>
        </>
    )
}