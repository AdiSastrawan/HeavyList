export const SkeletonLoader = ()=>{
  return (
  <div className="flex animate-pulse space-x-4">
    <div className="flex-1 space-y-4 py-1">
      <div className="h-2 w-32 rounded bg-gray-300"></div>
      <div className="space-y-3">
        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-2 h-2 rounded bg-gray-300"></div>
          <div className="col-span-1 h-2 rounded bg-gray-300"></div>
        </div>
        <div className="h-2 rounded bg-gray-300"></div>
        <div className="h-2 rounded bg-gray-300"></div>
      </div>
    </div>
  </div>
  )
}

export const CardLoader = ()=>{
  return (  
  <div 
  className={`bg-main 
    text-white rounded-4xl  overflow-hidden w-80 transform min-h-72 `}>  
      <div className="w-full h-48 bg-gray-800 animate-pulse"></div>
    <div className="p-5">
      <h3 className="text-xl font-bold mb-2 h-3 w-32 rounded-3xl animate-pulse bg-gray-800"></h3>
    </div>
    <div className={`w-full scale-y-0 group-hover:scale-y-100 group-hover:max-h-40 group-hover:duration-500 duration-450 group-hover:p-5 px-5 transition-all`}>
      <button  
      className="border-variant border px-2 py-1 rounded-xl"></button>
    </div>
  </div>)
}