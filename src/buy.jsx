import Japmala from './assets/japmala1.png';
import Beadbag from './assets/Beadbag.png';
import Krishnaframe from './assets/Krishna.png';
import Counter from './assets/Counter.png';

export default function Buy() {
  return (
    <>
      <div className="row">
        <div className="col-4">
          <div className="card h-100">
            <img src={Japmala} alt="japmala" className="card-img-top" />
            <div className="card-body">
              <h5>Japmala</h5>
              <p>Price: $19.99</p>
            </div>
          </div>
        </div>

        <div className="col-4">
          <div className="card h-100">
            <img src={Krishnaframe} alt="krishnaframe" className="card-img-top" />
            <div className="card-body">
              <h5>Krishna Frame</h5>
              <p>Price: $29.99</p>
            </div>
          </div>
        </div>

        <div className="col-4">
          <div className="card h-100">
            <img src={Beadbag} alt="beadbag" className="card-img-top" />
            <div className="card-body">
              <h5>Bead Bag</h5>
              <p>Price: $19.99</p>
            </div>
          </div>
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-4">
          <div className="card h-100">
            <img src={Counter} alt="counter" className="card-img-top" />
            <div className="card-body">
              <h5>Counter</h5>
              <p>Price: $9.99</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}