import { LayersPlus, SquarePen, Trash2 } from 'lucide-react';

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

        <table className='w-full my-4'>
          <tr className='text-left text-white bg-indigo-500'>
            <th className='py-2.5 pl-2'>Title</th>
            <th >Description</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
          <tr className='[&>th]:font-md bg-gray-100 text-left text-md border-b border-gray-300'>
            <th className='py-3 pl-2'>Server Cost</th>
            <th>this is the description of my product</th>
            <th>$500</th>
            <th>2026 Dec 20</th>
            <th>
              <div className='flex gap-3'>
                <button className='h-8 w-8 rounded bg-rose-500 text-white flex justify-center items-center hover:bg-rose-600 active:scale-105 transition-transform duration-300'><Trash2 /></button>
                <button className='h-8 w-8 rounded bg-green-500 text-white flex justify-center items-center hover:bg-green-600 active:scale-105 transition-transform duration-300'><SquarePen /></button>
              </div>
            </th>
          </tr>
          <tr className='bg-gray-100 text-left border-b border-gray-300'>
            <th className='py-3 pl-2'>Server Cost</th>
            <th>this is the description of my product</th>
            <th>$500</th>
            <th>2026 Dec 20</th>
            <th>
              <div className='flex gap-3'>
                <button className='h-8 w-8 rounded bg-rose-500 text-white flex justify-center items-center hover:bg-rose-600 active:scale-105 transition-transform duration-300'>
                  <Trash2 />
                </button>
                <button className='h-8 w-8 rounded bg-green-500 text-white flex justify-center items-center hover:bg-green-600 active:scale-105 transition-transform duration-300'>
                  <SquarePen />
                </button>
              </div>
            </th>
          </tr>
          <tr className='bg-gray-100 text-left text-md border-b border-gray-300'>
            <th className='py-3 pl-2'>Server Cost</th>
            <th>this is the description of my product</th>
            <th>$500</th>
            <th>2026 Dec 20</th>
            <th>
              <div className='flex gap-3'>
                <button className='h-8 w-8 rounded bg-rose-500 text-white flex justify-center items-center hover:bg-rose-600 active:scale-105 transition-transform duration-300'><Trash2 /></button>
                <button className='h-8 w-8 rounded bg-green-500 text-white flex justify-center items-center hover:bg-green-600 active:scale-105 transition-transform duration-300'><SquarePen /></button>
              </div>
            </th>
          </tr>
          <tr className='bg-gray-100 text-left text-md border-b border-gray-300'>
            <th className='py-3 pl-2'>Server Cost</th>
            <th>this is the description of my product</th>
            <th>$500</th>
            <th>2026 Dec 20</th>
            <th>
              <div className='flex gap-3'>
                <button className='h-8 w-8 rounded bg-rose-500 text-white flex justify-center items-center hover:bg-rose-600 active:scale-105 transition-transform duration-300'><Trash2 /></button>
                <button className='h-8 w-8 rounded bg-green-500 text-white flex justify-center items-center hover:bg-green-600 active:scale-105 transition-transform duration-300'><SquarePen /></button>
              </div>
            </th>
          </tr>
          <tr className='bg-gray-100 text-left text-md border-b border-gray-300'>
            <th className='py-3 pl-2'>Server Cost</th>
            <th>this is the description of my product</th>
            <th>$500</th>
            <th>2026 Dec 20</th>
            <th>
              <div className='flex gap-3'>
                <button className='h-8 w-8 rounded bg-rose-500 text-white flex justify-center items-center hover:bg-rose-600 active:scale-105 transition-transform duration-300'><Trash2 /></button>
                <button className='h-8 w-8 rounded bg-green-500 text-white flex justify-center items-center hover:bg-green-600 active:scale-105 transition-transform duration-300'><SquarePen /></button>
              </div>
            </th>
          </tr>
          <tr className='bg-gray-100 text-left text-md border-b border-gray-300'>
            <th className='py-3 pl-2'>Server Cost</th>
            <th>this is the description of my product</th>
            <th>$500</th>
            <th>2026 Dec 20</th>
            <th>
              <div className='flex gap-3'>
                <button className='h-8 w-8 rounded bg-rose-500 text-white flex justify-center items-center hover:bg-rose-600 active:scale-105 transition-transform duration-300'><Trash2 /></button>
                <button className='h-8 w-8 rounded bg-green-500 text-white flex justify-center items-center hover:bg-green-600 active:scale-105 transition-transform duration-300'><SquarePen /></button>
              </div>
            </th>
          </tr>
          
        </table>

      </div>

    </div>
  )
}

export default App