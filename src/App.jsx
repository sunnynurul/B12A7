import './App.css'
import Navbar from './Components/Navbar/Navbar'
import Banner from './Components/Banner/Banner'
import Issues from './Components/Issues/Issues'
import { Suspense, useState } from 'react'
import Footer from './Components/Footer/Footer'
import {ToastContainer} from 'react-toastify'

const fetchIssues= async()=>{
  const res= await fetch("/issues.json")
  return res.json()
}

const issuePromise=fetchIssues()

function App() {
  const [inProgressCount,setInProgressCount]=useState(0)
  const [clickedCards,setClickedCards]=useState([])
  // console.log(clickedCards)
  return (
    <>
        <Navbar></Navbar>
        <Banner inProgressCount={inProgressCount}></Banner>
        <Suspense fallback={<span className="loading loading-bars loading-xl"></span>}>
           <Issues clickedCards={clickedCards} setClickedCards={setClickedCards} inProgressCount={inProgressCount} setInProgressCount={setInProgressCount} issuePromise={issuePromise}></Issues>
        </Suspense>
        <Footer></Footer>
        <ToastContainer/>
    </>
  )
}

export default App
