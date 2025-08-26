export default function Header() {
  return (

  <header className="flex px-2 py-4 bg-purple-900 text-white">
    <div className="flex items-center justify-between w-full mx-auto max-x-7x1" >

      <div className="tituloTrevia">
         <h1>Trevia</h1>
      </div>

      <nav>
        <ul className="flex items-center justify-center gap-2">
          <li>
           <a href="../../">Home</a>
          </li>

          <li>
            <a href="../../viagem">Viagem</a>
          </li>

          <li>
            <a href="../../ejc">EJC</a>
          </li>

          <li>
            <a href="../../estudos">Estudos</a>
          </li>
          
        </ul>
      </nav>
    </div>
  </header>
   
  )
}