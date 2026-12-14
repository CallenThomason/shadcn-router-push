
interface AboutLayoutProps{
  children: React.ReactNode; 
}

const Aboutlayout = ({children}: AboutLayoutProps )=> {
  return (
    <main>
      <main className="p-8">{children} </main>
    </main>
  )
}

export default Aboutlayout
