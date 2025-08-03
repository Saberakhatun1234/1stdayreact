

function Navbar() {
  return (
    <div>
        <nav className="flex gap-4 bg-gray-700 p-2 justify-between">
            <div className="font-extrabold text-rose-700 text-3xl"><span className="text-4xl text-blue-900">F</span><span className="text-gray-900 text-xl ">i</span><span    className="text-gray-900 ">r</span><span className="text">r</span><span>t</span><span>Project</span></div>
            <div className="flex gap-4 justify-around">
            <a href="#" className=" hover:bg-amber-300 font-bold hover:rounded-2xl">home</a>
            <a href="#" className=" hover:bg-amber-300 font-bold hover:rounded-2xl">about</a>
            <a href="#" className=" hover:bg-amber-300 font-bold hover:rounded-2xl">contact</a>
            </div>
        </nav>
      
    </div>
  )
}

export default Navbar
