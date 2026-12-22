import React from 'react'
import Carouselcard from "./Carouselcard";
import newSpeaker101 from "../src/assets/spk2.jpg"
import newSpeaker104 from "../src/assets/spk3.jpg"
import newSpeaker119 from "../src/assets/spk19.jpg"
import newSpeaker120 from "../src/assets/spk20.jpg"
import newSpeaker121 from "../src/assets/spk21.jpg"
import newSpeaker124 from "../src/assets/spk25.jpeg"
import newSpeaker1000 from "../src/assets/kvd.png"
import speaker12Img from '../src/assets/SpakerImage12.jpeg';
import speaker5Img from '../src/assets/keynoteSpeaker5.jpeg';
import speaker2Img from '../src/assets/keynoteSpeaker2.png';


const speakersData = [
   {
      id: 120,
      name: "Prof. Manmath Kumar Badapanda",
      title: "Raja Ramanna Chair, Institute of Physics,  Bhubaneswar",
      image: newSpeaker120,
      gradient: "from-zinc-500 via-gray-600 to-slate-700",
      glow: "group-hover:shadow-zinc-500/30",
      borderGlow: "group-hover:border-zinc-400"
    },
  {
      id: 119,
      name: "Dr. Ashwini Kumar Rath",
      title: "CEO Batoi Systems Bhubaneswar",
      image: newSpeaker119,
      gradient: "from-stone-500 via-amber-700 to-orange-700",
      glow: "group-hover:shadow-stone-500/30",
      borderGlow: "group-hover:border-stone-400"
    },
   , {
      id: 121,
      name: "Mr. Managovinda Mishra",
      title: "Managing Director of NEMHANS Solutions Pvt. Ltd, Bhubaneswar",
      image: newSpeaker121,
      gradient: "from-neutral-600 via-stone-600 to-zinc-700",
      glow: "group-hover:shadow-neutral-500/30",
      borderGlow: "group-hover:border-neutral-400"
    }, {
      id: 125,
      name: "Mr. Subrat Tarenia",
      title: ", Regional Director -APAC RPA & Head of APAC Bid management, SAP",
      image: newSpeaker124,
      gradient: "from-neutral-600 via-stone-600 to-zinc-700",
      glow: "group-hover:shadow-neutral-500/30",
      borderGlow: "group-hover:border-neutral-400"
    },
     {
      id: 126,
      name: "Prof. K V D Prakash",
      title: "Dean HRD, Centurion University of Technology and Management, Odisha",
      image: newSpeaker1000,
      gradient: "from-neutral-600 via-stone-600 to-zinc-700",
      glow: "group-hover:shadow-neutral-500/30",
      borderGlow: "group-hover:border-neutral-400"
    },{
        id: 6,
        name: "Dr. Akshaya Kumar Moharana",
        title: "EEPlus, Inc., Engineering consultant, in Irving, Texas, United States",
        image: speaker2Img,
        gradient: "from-teal-500 via-cyan-600 to-blue-600",
        glow: "group-hover:shadow-teal-500/30",
        borderGlow: "group-hover:border-teal-400"
      },{
          id: 10,
          name: "Ms. Rasmita Samantaray",
          title: "Senior Engineer, Hyundai Motor Europe Technical Centre, Germany",
          image: speaker5Img,
          gradient: "from-yellow-400 via-amber-500 to-orange-500",
          glow: "group-hover:shadow-yellow-500/30",
          borderGlow: "group-hover:border-yellow-400"
        },{
            id: 12,
            name: "Mr. Sumanta Kumar Panda",
            title: "Principal Consultant, Mizuho Bank, USA",
            image: speaker12Img,
            gradient: "from-green-500 via-lime-500 to-emerald-600",
            glow: "group-hover:shadow-green-500/30",
            borderGlow: "group-hover:border-green-400"
          }
]

const IndustrySpeakers = () => {

  return (
  <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* ===== HERO / HEADER SECTION ===== */}
      <section className="relative w-full h-[220px] sm:h-[260px] md:h-[280px] overflow-hidden rounded-3xl shadow-2xl border border-white/20">
        {/* BACKGROUND CAROUSEL */}
        <div className="absolute inset-0 z-0 opacity-30 scale-105 transition-transform duration-1000 ease-out">
          <Carouselcard />
        </div>

        {/* VIBRANT GRADIENT OVERLAY */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-slate-950/90 via-blue-950/85 to-indigo-950/90 backdrop-blur-sm" />

        {/* HERO CONTENT */}
        <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-4 sm:px-8 gap-3">
          
          {/* BADGE WITH PULSE */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-blue-500/20 border border-white/20 shadow-inner animate-pulse">
            <span className="w-2 h-2 rounded-full bg-pink-400 animate-ping" />
            <span className="text-xs font-bold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-yellow-200 to-cyan-300">
              Featured Experts
            </span>
          </div>

          {/* MAIN HEADING */}
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold
            text-transparent bg-clip-text
            bg-gradient-to-r from-pink-400 via-yellow-300 to-blue-400"
            style={{
              textShadow:
                "2px 2px 0 rgba(0,0,0,0.5), 4px 4px 0 rgba(0,0,0,0.4)",
            }}
          >
            INDUSTRY SPEAKERS
          </h1>

         
        </div>
      </section>
{/* ===== SPEAKERS GRID ===== */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 sm:gap-8">
        {speakersData.map((speaker, index) => (
          <div
            key={speaker.id}
            className={`group relative flex flex-col items-center text-center bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-3xl p-6 transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-2xl ${speaker.glow} ${speaker.borderGlow}`}
            style={{
              animationDelay: `${index * 150}ms`,
            }}
          >
            {/* BACKGROUND GRADIENT GLOW ON HOVER */}
            <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${speaker.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none`} />

            {/* SPEAKER IMAGE CONTAINER */}
            <div className="relative mb-5 flex-shrink-0">
              {/* ANIMATED GRADIENT RING 
              */}
              <div className={`p-1 rounded-full bg-gradient-to-tr ${speaker.gradient} shadow-md group-hover:shadow-lg transition-all duration-500 group-hover:scale-105`}>
                <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden bg-slate-100 border-2 border-white">
                  <img
                    src={speaker.image}
                    alt={speaker.name}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>
              </div>
            </div>

            {/* SPEAKER INFO */}
            <div className="flex flex-col flex-1 justify-between space-y-3 mt-2 w-full">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-800 tracking-tight leading-snug group-hover:text-indigo-900 transition-colors duration-300">
                {speaker.name}
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed px-1 line-clamp-4">
                {speaker.title}
              </p>

              {/* BOTTOM COLORED ACCENT BAR */}
              <div className="pt-2 w-full flex justify-center">
                <span className={`h-1 w-12 rounded-full bg-gradient-to-r ${speaker.gradient} opacity-40 group-hover:w-24 group-hover:opacity-100 transition-all duration-500`} />
              </div>
            </div>
          </div>
        ))}
      </section>
      

    </div>
  )
}

export default IndustrySpeakers