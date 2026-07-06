import { useContext, useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { AppContext } from "../context/AppContext"


const Doctors = () => {


  const {speciality} = useParams()
  const [filter , setFilter] = useState([])
  const {doctors} = useContext(AppContext)
  const [showFilter, setShowFilter] = useState(false)
  const navigation = useNavigate()


  useEffect(() => {
  if (speciality) {
    setFilter(doctors.filter(doc => 
  doc.speciality.toLowerCase() === speciality.toLowerCase()
));

    setFilter(doctors.filter(doc => doc.speciality === speciality));
  } else {
    setFilter(doctors);
  }
}, [doctors, speciality]);

  
  
  

  return (
    <div>
      <p className="text-gray-600 font-medium ">Browse through doctors speciality.</p>
      <div className="flex flex-col sm:flex-row items-start gap-6 mt-5">
        <button className={`cursor-pointer py-1 px-3 border rounded text-sm transition-all sm:hidden ${showFilter ? 'bg-primary text-white' : " "}`} onClick={()=> setShowFilter(prev=> !prev)}>Filters</button>
        <div className={`flex-col gap-4 text-sm  ${showFilter ? "flex" : "hidden sm:flex"}`}> 
          <p onClick={()=>speciality === "Gynecologist" ? navigation ('/doctors') : navigation ('/doctors/Gynecologist')} className={`w-[96vw] sm:w-auto pl-4 py-1.4 border gap-2 border-gray-300 rounded transition-all cursor-pointer ${speciality === "Gynecologist" ? "bg-indigo-100 text-black" : " "}`}>Gynecologist</p>
          <p onClick={()=>speciality === "General physician" ? navigation ('/doctors') : navigation ('/doctors/General Physician')} className={`w-[96vw] sm:w-auto pl-4 py-1.4 border gap-2 border-gray-300 rounded transition-all cursor-pointer ${speciality === "General Physician" ? "bg-indigo-100 text-black" : " "}`}>General Physician</p>
          <p onClick={()=>speciality === "Dermatologist" ? navigation ('/doctors') : navigation ('/doctors/Dermatologist')} className={`w-[96vw] sm:w-auto pl-4 py-1.4 border gap-2 border-gray-300 rounded transition-all cursor-pointer ${speciality === "Dermatologist" ? "bg-indigo-100 text-black" : " "}`}>Dermatologist</p>
          <p onClick={()=>speciality === "Pediatricians" ? navigation ('/doctors') : navigation ('/doctors/Pediatricians')} className={`w-[96vw] sm:w-auto pl-4 py-1.4 border gap-2 border-gray-300 rounded transition-all cursor-pointer ${speciality === "Pediatricians" ? "bg-indigo-100 text-black" : ""}`}>Pediatricians</p>
          <p onClick={()=>speciality === "Neurologist" ? navigation ('/doctors') : navigation ('/doctors/Neurologist')} className={`w-[96vw] sm:w-auto pl-4 py-1.4 border gap-2 border-gray-300 rounded transition-all cursor-pointer ${speciality === "Neurologist" ? "bg-indigo-100 text-black" : " "}`}>Neurologist</p>
          <p onClick={()=>speciality === "Gastroenterologist" ? navigation ('/doctors') : navigation ('/doctors/Gastroenterologist')} className={`w-[96vw] sm:w-auto pl-4 py-1.4 border gap-2 border-gray-300 rounded transition-all cursor-pointer ${speciality === "Gastroenterologist" ? "bg-indigo-100 text-black" : " "}`}>Gastroenterologist</p>
        </div>
        <div className="w-full grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))]  gap-4 pt-5 gap-y-6 px-3 sm:px-0">
          {filter.map((item,index)=>(
                <div onClick={()=>navigation(`/appointment/${item._id}`)} className='border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-2.5 transition-all duration-300 ' key={index}>
                     <img 
  className="bg-blue-50 w-full h-48 object-cover" 
  src={item.image} 
  alt="" 
/>
                    <div className="p-4">
              <div className={`flex items-center gap-2 text-sm text-center ${item.available ? "text-green-500" : "text-gray-500"} `}>
                <p className={`w-2 h-2 ${item.available ?  "  bg-green-500 " : "bg-gray-500"} rounded-full`}></p>
                <p>{item.available ? "Available " : "Not Available"}</p>
              </div>
                        <p className='text-gray-900 text-lg font-medium'>{item.name}</p>
                        <p className='text-gray-600 text-sm '>{item.speciality}</p>
                    </div>
                </div>
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default Doctors