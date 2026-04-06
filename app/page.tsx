"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { Caveat_Brush } from "next/font/google";
  // import { Noto_Nastaliq_Urdu } from "next/font/google";


const caveat = Caveat_Brush({
  weight: "400",
  subsets: ["latin"],
});

export default function Home() {
  // const [showSurprise, setShowSurprise] = useState(false);
  const [showPoetry, setShowPoetry] = useState(false);
  

// const urduFont = Noto_Nastaliq_Urdu({
//   weight: "400",
//   subsets: ["arabic"],
// });

  // 🎆 Confetti on load
  useEffect(() => {
    confetti({
      particleCount: 200,
      spread: 120,
      origin: { y: 0.6 },
    });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-pink-900 text-white overflow-hidden">

  

      {/* Glow Effects */}
      <div className="absolute w-[300px] h-[300px] bg-pink-500 opacity-20 blur-3xl rounded-full top-10 left-10 animate-pulse"></div>
      <div className="absolute w-[300px] h-[300px] bg-purple-500 opacity-20 blur-3xl rounded-full bottom-10 right-10 animate-pulse"></div>

      {/* HERO */}
      <div className="flex flex-col items-center justify-center text-center pt-20 px-5">
        <h1 className={`text-5xl md:text-7xl animate-fadeIn ${caveat.className}`}>
          Happy Birthday 
        </h1>

        <h2 className={`text-7xl md:text-9xl text-pink-400 drop-shadow-[0_0_20px_rgba(255,0,150,0.8)] ${caveat.className}`}>
          SHAJEEAH
        </h2>

        {/* Image */}
        <div className="mt-10 relative group">
          <div className="absolute inset-0 rounded-full bg-pink-500 blur-2xl opacity-40 group-hover:scale-110 transition"></div>

          <Image
            src="/static/updated.jpeg"
            alt=""
            width={300}
            height={300}
            className="rounded-full border-4 border-white relative z-10 hover:scale-105 transition duration-500"
          />
        </div>
      </div>

      {/* MESSAGE */}
      <div className="flex justify-center mt-20 px-5">
        <div className="max-w-2xl backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 text-center animate-fadeUp">
          <h3 className={`text-4xl text-pink-300 mb-4 ${caveat.className}`}>
            Wish You
          </h3>

          <p className={`text-lg text-gray-200 ${caveat.className}`}>
            A very happy 18th birthday!
Wishing you, a day full of happiness and smiles.  
May your life always be filled with peace, success, and beautiful moments.  
Shajee you are always in my thoughts, and I pray for you every day.  
May you keep shining and achieve everything you dream of 💫
          </p>
        </div>
      </div>



<div className="flex justify-center mt-10 px-5 animate-fadeUp">
  <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl text-center w-full max-w-xl">

    <div className="flex flex-col items-center gap-4">
      
      <p className={`text-[1.5rem] text-pink-300 ${caveat.className}`}>
        Voice For You
      </p>

      {/* 🎧 AUDIO CONTAINER */}
      <div className="w-full bg-black/30 rounded-xl p-3 border border-white/10">
        <audio
          controls
          className="w-full rounded-lg"
        >
          <source src="/static/toshajee.mp3" type="audio/mpeg" />
        </audio>
      </div>

    </div>

  </div>
</div>



{/* 🌙 POETRY BUTTON */}
<div className="flex justify-center mt-20">
  <button
    onClick={() => setShowPoetry(!showPoetry)}
    className={`px-8 py-3 bg-purple-500 hover:bg-purple-600 ${caveat.className} rounded-full text-xl shadow-lg hover:scale-110 transition`}
  >
    Lines For You
  </button>
</div>

{/* 🌙 URDU POETRY SECTION */}
{showPoetry && (
  <div className="flex justify-center mt-10 px-5 animate-fadeUp">
    <div className="relative max-w-2xl text-center backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl">

      <div className="absolute inset-0 bg-purple-500 opacity-10 blur-2xl rounded-3xl"></div>

      <div className="relative z-10">
        <h3 className={`text-3xl text-pink-300 mb-6 ${caveat.className}`}>
         اشعارِ اریب
        </h3>

        <p className="text-lg md:text-xl leading-relaxed text-gray-200 text-right [font-family:'Noto_Nastaliq_Urdu']">
          میرے دل کی ہے ایک آرزو <br />
          میں بیٹھوں تیرے روبرو <br /><br />

          ابھی گزشتہ دنوں کی بات ہے <br />
          میں نے دیکھے بہت سے خواب ہے <br /><br />

         کاش وہ باتیں ساری بتاؤں میں <br />
          نہ نظریں تُجھ سے چُراؤں میں <br /><br />

          تو عشق کا مجھ سے گِلا کرے <br />
          وہ باتیں ساری صَلاح کرے <br /><br />

          پھر تُجھ کو تھوڑا غم بھی ہو <br />
          اور آنکھیں تیری نم بھی ہو <br /><br />

          تو آنسو تھوڑے گھیرا بھی لے <br />
          اور مجھ کو اپنا بنا ہی لے <br /><br />

          <span className="text-pink-300">غرض:</span> <br />
          میرے دل کی ہے ایک آرزو <br />
          میں بیٹھوں تیرے روبرو
        </p>
      </div>

    </div>
  </div>
)}


     <div className="flex justify-center mt-20">
  <div className=" overflow-hidden rounded-3xl border border-white/30 mx-10">
    <Image
      src="/static/both.jpeg"
      alt=""
      width={300}
      height={300}
      className="w-full h-full object-cover hover:scale-105 transition duration-500"
    />
  </div>
</div>

      {/* FOOTER */}
      <div className="text-center mt-20 pb-10">
        <p className={`${caveat.className}`}>
          From <span className="text-pink-400">Muhammad Areeb</span>
        </p>
        <p className={`${caveat.className}`}>
          To <span className="text-purple-400">Shajeeah Bhattee</span>
        </p>
      </div>
    </div>
  );
}