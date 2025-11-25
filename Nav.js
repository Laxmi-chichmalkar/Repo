import React from 'react'

export default function Nav() {
  return (
    <div>
      <nav class="navbar navbar-expand-sm navbar-dark bg-dark">
  <div class="container-fluid">
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mynavbar">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="mynavbar">
      <ul class="navbar-nav me-auto">
        <li class="nav-item">
          <a class="nav-link" href="javascript:void(0)">Task</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="javascript:void(0)">Home</a>
        </li>
      </ul>
      <form class="d-flex">
        <button class="btn btn-primary" type="button">Search</button>
      </form>
    </div>
  </div>
</nav>

    </div>
  )
}
