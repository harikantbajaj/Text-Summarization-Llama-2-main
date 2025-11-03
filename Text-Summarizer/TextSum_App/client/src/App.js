import React from "react";
import Header from "./components/Header";
import Home from "./components/Home";
import RequestImg from './components/RequestImg';
import RequestUrl from "./components/RequestUrl";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="w-full h-screen font-bodyfont text-gray-100 relative bg-gradient-to-b from-gray-900 via-black to-gray-900 overflow-scroll">
      <Header title="Text Summarizer"/>
      <Home/>
      <section className="w-full mx-auto max-w-7xl my-10 justify-center items-center">
        <RequestImg/>
      </section>
      <section className="w-full mx-auto max-w-7xl my-10 justify-center items-center">
        <RequestUrl/>
      </section>
      <Footer />
    </div>
  );
}

export default App;