
import './App.css'
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment } from './features/counter/counterSlice.js'
import { MdAddCircleOutline } from "react-icons/md";

function App() {
  const count = useSelector(state => state.counter.value)
  const dispatch = useDispatch()
  return (
    <>
      <div className="mt-[230px] m-auto flex justify-center items-center gap-x-10">
        <button
          aria-label="Decrement value"
          onClick={() => dispatch(decrement())}


          class="flex justify-center items-center gap-2 w-28 h-12 cursor-pointer rounded-md shadow-2xl text-white font-semibold bg-gradient-to-r from-[#fb7185] via-[#e11d48] to-[#be123c] hover:shadow-xl hover:shadow-red-500 hover:scale-105 duration-300 hover:from-[#be123c] hover:to-[#fb7185]"
        >
          <svg viewBox="0 0 15 15" class="w-5 fill-white">
            <svg
              class="w-6 h-6"
              stroke="currentColor"
              stroke-width="1.5"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                stroke-linejoin="round"
                stroke-linecap="round"
              ></path>
            </svg>
          </svg>
        </button>


        <div className="group cursor-pointer transform transition-all duration-500 hover:scale-105 hover:-rotate-1">
          <div className="text-white rounded-3xl border border-white/10 bg-gradient-to-br from-[#010101] via-[#090909] to-[#010101] shadow-2xl duration-700 z-10 relative backdrop-blur-xl hover:border-white/25 overflow-hidden hover:shadow-white/5 hover:shadow-3xl w-[350px]">

            <div className="absolute inset-0 z-0 overflow-hidden">
              <div
                className="absolute inset-0 bg-gradient-to-tr from-white/5 to-white/10 opacity-40 group-hover:opacity-60 transition-opacity duration-500"
              ></div>

              <div
                style={{ animationDelay: "0.5s" }}
                className="absolute -bottom-20 -left-20 w-48 h-48 rounded-full bg-gradient-to-tr from-white/10 to-transparent blur-3xl opacity-30 group-hover:opacity-50 transform group-hover:scale-110 transition-all duration-700 animate-bounce"
              ></div>

              <div className="absolute top-10 left-10 w-16 h-16 rounded-full bg-white/5 blur-xl animate-ping"></div>
              <div
                style={{ animationDelay: "1s" }}
                className="absolute bottom-16 right-16 w-12 h-12 rounded-full bg-white/5 blur-lg animate-ping"
              ></div>

              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-x-12 translate-x-full group-hover:translate-x-[-200%] transition-transform duration-1000"></div>
            </div>

            <div className="py-12.5 px-7.5 relative z-10">
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-6">
                  <div className="absolute inset-0 rounded-full border-2 border-white/20 animate-ping"></div>
                  <div style={{ animationDelay: "0.5s" }} className="absolute inset-0 rounded-full border border-white/10 animate-pulse"></div>

                  <div className="p-6 rounded-full backdrop-blur-lg border border-white/20 bg-gradient-to-br from-black/80 to-black/60 shadow-2xl transform group-hover:rotate-180 group-hover:scale-110 transition-all duration-500 hover:shadow-white/20">
                    {/* ++++++++ */}
                    <div className="transform group-hover:rotate-180 transition-transform duration-500">
                      <p className='text-BonheurRoyale text-[25px]' >{count}</p>
                    </div>
                    {/* ++++++++ */}
                  </div>
                </div>

                <div className="mb-4 transform group-hover:scale-105 transition-transform duration-300">
                  <p className="text-3xl font-bold bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent animate-pulse">
                    Buttons for changes
                  </p>
                </div>


                <div className="mt-6 w-1/3 h-0.5 bg-gradient-to-r from-transparent via-white to-transparent rounded-full transform group-hover:w-1/2 group-hover:h-1 transition-all duration-500 animate-pulse"></div>

                <div className="flex space-x-2 mt-4 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                  <div
                    style={{ animationDelay: "0.1s" }}
                    className="w-2 h-2 bg-white rounded-full animate-bounce"
                  ></div>
                  <div
                    style={{ animationDelay: "0.2s" }}
                    className="w-2 h-2 bg-white rounded-full animate-bounce"
                  ></div>
                </div>
              </div>
            </div>

            <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-white/10 to-transparent rounded-br-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-white/10 to-transparent rounded-tl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>
        </div>

        <button

          aria-label="Increment value"
          onClick={() => dispatch(increment())}

          class="flex justify-center items-center gap-2 w-28 h-12 cursor-pointer rounded-md shadow-2xl text-white font-semibold bg-gradient-to-r from-[#34d399] via-[#059669] to-[#064e3b] hover:shadow-xl hover:shadow-green-500 hover:scale-105 duration-300 hover:from-[#064e3b] hover:to-[#34d399]"
        >
          <MdAddCircleOutline className='scale-120' />
        </button>

      </div >

    </>
  )
}

export default App
