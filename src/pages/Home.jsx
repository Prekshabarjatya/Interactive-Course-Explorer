import React from 'react'
import Sidebar from "../components/layout/Sidebar";
const Home = () => {
  return (
    <div className ="flex h-screen">
        <Sidebar />
        <div className="flex-1 p-6">
            Select a course to begin.
        </div>
    </div>
  )
}

export default Home