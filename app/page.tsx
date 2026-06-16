"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { Caveat_Brush } from "next/font/google";

const caveat = Caveat_Brush({
  weight: "400",
  subsets: ["latin"],
});

export default function Home() {
  const [showPoetry, setShowPoetry] = useState(false);
  // Popup state management
  const [showPopup, setShowPopup] = useState(true);

  // 🎆 Confetti triggers when popup is closed (or on load if you prefer)
  const handleClosePopup = () => {
    setShowPopup(false);
    confetti({
      particleCount: 200,
      spread: 120,
      origin: { y: 0.6 },
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-pink-900 text-white overflow-hidden relative">
      
      {/* ✉️ POPUP OVERLAY */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xl animate-fadeIn">
          <div className="bg-white/15 border border-white/20 backdrop-blur-2xl rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl text-center flex flex-col max-h-[85vh]">
            
            {/* Title */}
            <h2 className={`text-4xl text-pink-400 mb-4 tracking-wide ${caveat.className}`}>
              Shajeeeee!
            </h2>

            {/* Scrollable Message Box */}
            <div className={`text-lg text-gray-200 space-y-4 overflow-y-auto pr-2 mb-6 max-h-[50vh] text-left md:text-center custom-scrollbar ${caveat.className}`}>
              <p className="text-xl text-center text-pink-200">Assalamualaikum,</p>
              
              {/* Aap apna bada message yahan likh sakte hain. Yeh auto-scroll hoga */}
              <p>
                

Mujhe nahii pata ke Tum ye msg dekhogi ya nahii phir ye website khologi ya nahii but ek umeed Liye ye msg likh rha hun. Mere zehn o guman ke mutabik to Tum bilkul Kush Hogi aur raho kush agr mai parishaani tha tumhare Liye to me is mai aese hi Kush hun. Aik baat kahun to mujhe is ka koi malal nahii ke Maine Tumhe unfollow Kiya Tumhe unfriend Kiya wo is Liye ke mujhe Jis chiz ki umeed thi ke Tum birthday wish sab se pehle krogii tumne wo pure din nahi Kiya , aur Tum bhi sahii ho apni jagah JB baat saari khatam ho gaii too, lkn Jis din humari wo baatein hui us din mamma ki tabbiyat bohot kharab thi, sab mamma ko lekr hostipal gaye hue the aur Mai itne pressure me tumse baat kr rha thaa , Tumhe mana bhi nahi kr sakhta thaa itni duaon ke baat aur Koshish ke baat tumne msg Kiya thaa , 9 April ko humari wo baat hui aur 1 maheena intezaar Kiya 9 may tak but tumne msg nahii Kiya aur shyd 1st time aesa hua Hoga ke me apni birthday me Roya, Kitna ajeeb lagta hai na Mai Roya, larka bhi kabhi roo sakhta haii .... ? Han roo sakhta haii Areeb roo sakhta haii Shajeeah ke Liye . Tumhe pata haii Tumhe kaha tha duaon ka silsila bhi khatam kroo ab , nahii kr pata Mai blke itni shiddad se mangta hun Tumhe , mere papers hue laga tha shyd masroofiyat me tumhara khayal nahii aaega lkn papers ki tayyari ho ya exam hall tumhari yaad sar pr rahii , pata nahii ye sooch rha tha ke papers khatam ho jaenge to sab théek ho jaegaa tumhara msg a jaegaa Kuch dino ki BAAT haii , ab to papers bhi khatam ho gaee aur ab to tmharii insta id bhi nahii dikh rhii mujhe laga tumne block kr diya mujhe Maine doosra account banaya aur Jiya notyoursjiya jaise har keywords dhaal liyee sir Waqar ke followers me gaya nahii dikhi I'd Ahmed ko follow krke uske followers me gaya nahii dikhi I'd . Shajeeah Sach kahun to bohot Akela ho gaya hun Mai , ab to koi dost ka bhi msg nahii Ata sab masroof Hain , papers khatam ho gae Hain ab ghr pr booj ban gaya hun kahin Bahar nikalne ka paise kamane ka pressure, papers ke result ka pressure , Tumhe pata hai tumhare ilawa Kisi ko apni baatein share nahii krta bhale Mera Kitna hi close dost kiun na ho , Shajeeah Maine kabhi zaroorat parne pr Tumhe yaad nahii Kiya Maine to har lamhe tumhara soocha haii , Raaste to Allah banata hai na to hum ghr ke mamlaat aur rules ye kiun soochen. Tumne kaha tha ke sab abhi khatam krdo wrna baad me mujhe taqleef Hogi agr naseeb nahii hua to shyd us waqt khud ko Mai smjha lun lkn abhi kaise , is qadar akeela ho gaya hun usme bss tumhare bade me sooch kr humare purane moments ke bade me sooch kr ..... Achaa Tumhe pata haii Mai itne umeed se Dua kiun kr rha hun kiun ke JB raasta koi Nazar nahii ae us waqt hi Dua krna to TAWAKAL haii aur pehle jaise moajze dekhe ab bhi ussi ka muntazir hun.

Garz shajeeah agr Dil kare to mujhe ek moqa zaroor dena , Tum tasawar bhi nahi kr sakhti mere dil ke mamlaat. 

              </p>
              <p className="text-center text-pink-300">
                
Khuda Hafiz
              </p>
            </div>

            {/* OK Button */}
            <button
              onClick={handleClosePopup}
              className={`w-full py-3 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 rounded-xl font-semibold text-xl tracking-wider transition transform hover:scale-105 active:scale-95 shadow-lg shadow-pink-500/20 ${caveat.className}`}
            >
              I am waiting Shajee...
            </button>
          </div>
        </div>
      )}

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

      {/* AUDIO SECTION */}
      <div className="flex justify-center mt-10 px-5 animate-fadeUp">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl text-center w-full max-w-xl">
          <div className="flex flex-col items-center gap-4">
            <p className={`text-[1.5rem] text-pink-300 ${caveat.className}`}>
              Voice For You
            </p>

            {/* 🎧 AUDIO CONTAINER */}
            <div className="w-full bg-black/30 rounded-xl p-3 border border-white/10">
              <audio controls className="w-full rounded-lg">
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

                ابھی گزشتہ دنوں کی बात ہے <br />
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

      {/* IMAGE BOTTOM */}
      <div className="flex justify-center mt-20">
        <div className="overflow-hidden rounded-3xl border border-white/30 mx-10">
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