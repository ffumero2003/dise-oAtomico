import { motion } from "framer-motion";

export default function Card({ imageUrl, model, colour, startYear, endYear, width, height }){
  return(
      <motion.div
      whileHover="hover"
      initial="rest"
      animate="rest"
      className="relative overflow-hidden rounded-2xl shadow-lg cursor-pointer h-80 w-[400px]"
      >
        <motion.img 
        src={imageUrl} 
        alt={model} 
        className="w-full h-full object-cover"
        variants={{
          rest: { scale: 1},
          hover: { scale: 1.3 }
        }}
        transition={{ duration: 1}} />

        <motion.div
        className="absolute bottom-0 bg-black/80 flex flex-col items-start gap-2 mx-auto p-4 w-full   justify-center text-white"
        variants={{
          rest: { opacity: 0, y: 100 },
          hover: { opacity: 1, y: 0 }
        }}
        transition={{ duration: .9, ease: "anticipate" }}>
          <h6 className="text-md font-thin">{colour}</h6>
          <h3 className="text-2xl font-bold">{model}</h3>
          <p className="text-sm">{startYear} - {endYear}</p>
          <p className="text-sm">Width: {width}</p>
          <p className="text-sm">Height: {height}</p>
        </motion.div>
      
      </motion.div>
  )
}