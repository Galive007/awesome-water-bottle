import { Suspense } from 'react'
import './App.css'
import Bottles from './Component/Bottles/Bottles'
const bottlesPromise=fetch('./bottles.json')
.then(res=>res.json())

const bottlesGitApiPromise=fetch('https://raw.githubusercontent.com/ProgrammingHero1/awesome-water-bottles/refs/heads/main/public/bottles.json')
.then(res=>res.json())
  
function App() {

  return (
    <>
      <h1 className='text-center'>Awesome Water Bottle</h1>
      <Suspense fallback={<h4  className='text-center'>Bottles Are Loading...</h4>}>
      <Bottles bottlesPromise={bottlesPromise} bottlesGitApiPromise={bottlesGitApiPromise}></Bottles>
      </Suspense>
    </>
  )
}

export default App
