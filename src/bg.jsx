import Pdf from "./assets/SwParam_3Gita-1-18_Verses-Summary-Book_ENA5.pdf"
export default function Bg()
{
    return(
        <>
            <div className="row">
                <div className="col-12">
                    <div className="card">
                        <div className="card-body">
                            <h6>Bhagwad gita summary</h6>
                            <iframe src={Pdf} title="PDF Preview" width="100%" height="500px"></iframe>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}