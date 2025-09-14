import { useState } from "react"
import { motion } from "framer-motion"
import { useEffect } from "react"
import { useRef } from "react"

const slides = [
  {
    id: 1,
    img: "https://www.tudn.com/_next/image?url=https%3A%2F%2Fst1.uvnimg.com%2F4b%2Fbd%2Fbef6e2c543288057c3a6560da5dc%2Fgettyimages-962792726.jpg&w=1280&q=75",
    title: "Cristiano Ronaldo, 5 Trophies",
  },
  {
    id: 2,
    img: "https://images2.minutemediacdn.com/image/upload/c_crop,w_2717,h_1528,x_0,y_55/c_fill,w_1200,ar_16:9,f_auto,q_auto,g_auto/images/voltaxMediaLibrary/mmsport/si/01jv24t6jbshdds6e43v.jpg",
    title: "Lionel Messi, 4 Trophies",
  },
  {
    id: 3,
    img: "https://images.daznservices.com/di/library/DAZN_News/ba/96/neymar-ucl-trophy-june2016_1edbi03xlo4nf1phltyhjoos9h.jpg?t=368000067",
    title: "Neymar, 1 Trophy",
  },
  {
    id: 4,
    img: "https://ichef.bbci.co.uk/ace/standard/624/cpsprodpb/DDB4/production/_101765765_bale-trophy-pa.jpg",
    title: "Gareth Bale, 5 Trophies",
  },
  {
    id: 5,
    img: "https://a3.espncdn.com/combiner/i?img=%2Fphoto%2F2022%2F0531%2Fr1019656_1296x729_16%2D9.jpg",
    title: "Dani Carvajal, 6 Trophies",
  },
  {
    id: 6,
    img: "https://www.reuters.com/resizer/v2/KHW2F7B2KZIONC4QPORZI5C34E.jpg?auth=d3cedf109e03513e2fac3f27384b29ac4e7629568ac2524b87e7533ea14e666c&width=4763&quality=80",
    title: "Désiré Doué, 1 trophy",
  },
]

export default function GallerySlider() {
  const [active, setActive] = useState(0)


  return (
    <div className="h-dvh w-dvw bg-black">
      <div className="flex flex-col justify-center items-center w-full h-full">
        <h1 className="text-white p-3 text-xl md:text-4xl font-extrabold">Football Players</h1>
        <h4 className="text-white p-3 text-md md:text-xl font-extrabold">Champions League Trophies: </h4>
          <div className="flex gap-4 w-[90%] max-w-[1390px] p-4">
          {slides.map((slide, i) => {
            const isActive = active === i
            return (
              <motion.div
                key={slide.id}
                tabIndex={0}
                onClick={() => setActive(i)}
                onKeyDown={(e) => e.key === "Enter" && setActive(i)}
                className={`relative cursor-pointer overflow-hidden rounded-xl shadow-lg transition-all duration-700 ease-in-out ${
                  isActive ? "flex-[3]" : "flex-[1] grayscale"
                }`}
                layout
              >
                <motion.img
                  src={slide.img}
                  alt={slide.title}
                  className="object-cover w-full h-[400px]"
                  animate={{
                    scale: isActive ? 1.05 : 1,
                    filter: isActive ? "grayscale(0%)" : "grayscale(100%)",
                  }}
                  transition={{ duration: 0.8 }}
                />
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="absolute bottom-0 left-0 text-black bg-white/70 px-3 py-1 w-full rounded text-lg md:text-xl font-bold shadow-lg"

                  >
                    {slide.title}
                  </motion.div>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
