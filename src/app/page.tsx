"use client";
import { useState } from "react";

export default function Page(){
  const [page,setPage]=useState("home");

  const img: Record<string, string>={
    home:"https://images.unsplash.com/photo-1568605114967-8130f3a36994",
    listings:"https://images.unsplash.com/photo-1572120360610-d971b9d7767c",
    agents:"https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    contact:"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4"
  };

  return(
    <div className="min-h-screen flex flex-col bg-gray-100">
      <nav className="flex justify-between p-4 bg-black text-white">
        <h1>Real Estate</h1>
        <div className="flex gap-6">
          {["home","listings","agents","contact"].map(p=>(
            <button key={p} onClick={()=>setPage(p)}>{p}</button>
          ))}
        </div>
      </nav>

      <div className="flex-1 p-6">
        <img src={img[page]} className="rounded"/>
      </div>

      <footer className="text-center p-4 bg-black text-white mt-auto">© 2026</footer>
    </div>
  );
}