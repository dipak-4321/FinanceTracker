import { LayersPlus } from 'lucide-react';

const App = () => {
  return (
    <div className='bg-slate-900 min-h-screen py-4 flex flex-col '> 

      <div className='w-9/12 mx-auto rounded px-4 py-2 bg-white'>

        <div className='flex justify-between px-4 py-3 items-center'>
          <h1 className='hover:scale-115 transition-transform duration-400 p-2 text-3xl font-bold'>💰 Expense Tracker</h1>
          <button className='hover:bg-indigo-600 active:scale-105  transition-transform duration-300 py-0 h-12 px-9 text-white rounded bg-indigo-500 flex gap-2 items-center'>
           <LayersPlus /> 
             Add 
          </button>
        </div>
        <input
        className='w-full h-10 rounded-2xl px-4 py-1 bg-gray-100 border border-cyan-400 outline-0 '
        type="text" 
        placeholder='Enter your Expense'/>


      </div>

    </div>
  )
}

export default App