import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';
import krishnaImg from './assets/krishna.png';
import Banner from './assets/image.png'

export default function Home() {
    return (
        <div className="container-fluid p-0" style={{ width:"100%", backgroundColor: "#FFF8E7", color: "#2C2C2C" }}>
            <div className="container p-0">
                <div style={{ width: "100%" }}>
                    <img src={Banner} alt="Banner" style={{ width: "100%", height: "auto", display: "block" }} />
                </div>
            </div>
        </div>
    );
}