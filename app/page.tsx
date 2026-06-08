"use client";
import Navbar from "../components/Navbar";
import Hero from "../components//Hero";
import Footer from "../components/Footer";
import React, { useEffect, useState, useRef } from "react";
import { useSession } from "../hooks/useSession";


const Home = () => {

  const { user, setUser } = useSession();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar user={user} setUser={setUser} />
      <div className="flex-1 flex">
        <Hero />
      </div>
      <Footer />
    </div>
  );
}

export default Home