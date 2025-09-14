import { useEffect, useState } from "react"
import Card from "./components/card"

function App() {
  const [cars, setCars] = useState([])
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(true)
  const [visibleCount, SetVisibleCount] = useState(9)

  const handleLoad = () => {
    SetVisibleCount(prev => prev + 9)
  }

  useEffect(() => {
    const info = async() => {
      try{
        const res = await fetch("../sample.json")
        if(!res.ok) throw new Error("Error");
        const data = await res.json();
        setCars(data)      
      } catch(error){
        setError(error)
      } finally{
        setLoading(false)
      }
    } 

    info()
  }, [])

  if(error) return <p>{error}</p>
  if(loading) return <p>Loading...</p>

  return (
    <div className="min-h-screen w-full bg-black">
      <h1 className="text-white text-4xl font-bold p-5 ">Toyota</h1>
      <div className="grid grid-cols-3 place-items-center">
        {cars.slice(0, visibleCount).map((car, i) => (
          <div key={i} className="p-5">
            <Card
              imageUrl={car["Image Url"]}
              model={car.Model}
              colour={car.Colour}
              startYear={car["Year Start"]}
              endYear={car["Year End"]}
              width={car.Width}
              height={car.Height}
            />
          </div>
        ))}
      </div>
      {visibleCount < cars.length && (
        <div className="flex justify-center items-center pb-10">
          <button
          onClick={handleLoad}
          className="mt-6 px-6 py-2 bg-white text-black rounded-lg hover:bg-gray-500 hover:text-white duration-500 transition cursor-pointer"

          >
            See More
          </button>
      </div>
      )}
    </div>
  )
}

export default App
