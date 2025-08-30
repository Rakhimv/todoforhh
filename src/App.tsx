import './App.css'
import TodoBox from './components/TodoBox'

function App() {

  return (
    <div className='flex flex-col items-center justify-center mt-[100px]'>
      <h1 className="text-[#e1bfbc] font-roboto font-thin text-[80px]">
        todos
      </h1>

      <TodoBox />
    </div>
  )
}

export default App
