import Mysweet from "/home/user/solutiontech/harekrishnaapp/src/assets/George Harrison - My Sweet Lord.mp4"
import Ng from "/home/user/solutiontech/harekrishnaapp/src/assets/vidssave.com Nadiya Godrume 360P.mp4"
import Pd from "/home/user/solutiontech/harekrishnaapp/src/assets/YTDown_YouTube_Je-Anilo-Prema-Dhana_Media_wJToXPKzUcQ_004_360p.mp4"
import Mns from "/home/user/solutiontech/harekrishnaapp/src/assets/Gopinath Mama Nivedana Suno - Bhaktivinoda Thakura.mp4"
import Mmm from "/home/user/solutiontech/harekrishnaapp/src/assets/Bhajan_ Mama Mana Mandire _ ISKCON Atlanta _ Amarendra Dāsa.mp4"
import Vt from "/home/user/solutiontech/harekrishnaapp/src/assets/Vaishnava Thakura.mp4"
export default function Vsong()
{
    return (
        <>
            <h1 className="text-center mb-5">Welcome to our app, Hare krishna!</h1>
            <div className="row">
                <div className="col-4">
                    <div className="card">
                        <video className="card-image-top" controls style={{height:"220px", objectFit:"cover"}}>
                            <source src={Pd} type="video/mp4"/>
                        </video>
                        <div className="card-body
                        ">
                            <h5>Je Anilo Prema Dhana</h5>
                        </div>
                    </div>
                </div>
                  <div className="col-4">
                    <div className="card">
                                                <video className="card-image-top" controls style={{height:"220px", objectFit:"cover"}}>
                            <source src={Vt} type="video/mp4"/>
                        </video>
                        <div className="card-body">
                            <h5>Ohe Vaishnava Thakur</h5>
                        </div>
                    </div>
                </div>
                  <div className="col-4">
                    <div className="card">
                                                <video className="card-image-top" controls style={{height:"220px", objectFit:"cover"}}>
                            <source src={Ng} type="video/mp4"/>
                        </video>
                        <div className="card-body">
                            <h5>Nadiya Godrume</h5>
    
                        </div>
                    </div>
                </div>
            </div>
                        <div className="row">
                <div className="col-4">
                    <div className="card">
                                                <video className="card-image-top" controls style={{height:"220px", objectFit:"cover"}}>
                            <source src={Mmm} type="video/mp4"/>
                        </video>
                        <div className="card-body">
                            <h5>Mama Mana Mandire</h5>
                          
                        </div>
                    </div>
                </div>
                  <div className="col-4">
                    <div className="card">
                                                <video className="card-image-top" controls style={{height:"220px", objectFit:"cover"}}>
                            <source src={Mns} type="video/mp4"/>
                        </video>
                        <div className="card-body">
                            <h5>Mama Nivedana Suno</h5>
                        
                        </div>
                    </div>
                </div>
                  <div className="col-4">
                    <div className="card">
                                                <video className="card-image-top" controls style={{height:"220px", objectFit:"cover"}}>
                            <source src={Mysweet} type="video/mp4"/>
                        </video>
                        <div className="card-body">
                            <h5>My sweet lord</h5>
                           
                        </div>
                    </div>
                </div>
            </div>
            
        </>
    )
}
