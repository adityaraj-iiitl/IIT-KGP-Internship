import {Link} from 'react-router-dom'

export default function Navbar()
{
    return(
      <nav class="navbar navbar-expand-lg navbar-dark bg-primary px-3">
        <a class="navbar-brand fw-bold" href="/">Hare Krishna</a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="nav">
        <ul class="navbar-nav ms-auto">
            <li class="nav-item"> <a class="nav-link active" href="/">Home</a></li>
            <li class="nav-item"> <a class="nav-link" href="/vaishnavsong">Vaishnava Songs</a></li>
            <li class="nav-item"> <a class="nav-link" href="/bg">Bhagwad Gita</a></li>
            <li class="nav-item"> <a class="nav-link" href="/buy">Buy</a></li>
        </ul>
      </div>
      </nav>
    )
}
