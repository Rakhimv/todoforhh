import { useState } from "react"
import { FiChevronDown } from "react-icons/fi"
import TodoItem from "./TodoItem"


export type Item = {
    id: number
    text: string
    status: "active" | "completed"
}

type FilterType = "active" | "completed" | "all"
type FilterButtons = {

    text: string,
    type: FilterType
}

const TodoBox = () => {
    const [val, setVal] = useState<string>("")
    const [err, setErr] = useState<boolean>(false)
    const [items, setItems] = useState<Item[]>([])

    const submitTodo = (e: React.FormEvent) => {
        e.preventDefault()
        if (val.trim() === "") {
            setErr(true)
        } else {
            setErr(false)
            setItems(items => [{ id: items.length + 1, text: val, status: "active" }, ...items])
            setVal("")
        }
    }


    const onChangeTask = (id: number) => {
        setItems(items =>
            items.map(item =>
                item.id === id
                    ? { ...item, status: item.status === "active" ? "completed" : "active" }
                    : item
            )
        )
    }

    const [activeFilBtn, setActiveFilBtn] = useState<FilterType>("all")

    const filterItems = (type: FilterType) => {
        setActiveFilBtn(type)
    }

    const visibleItems = items.filter(item => {
        if (activeFilBtn === "active") return item.status === "active"
        if (activeFilBtn === "completed") return item.status === "completed"
        return true
    })


    const filterButtons: FilterButtons[] = [
        {
            text: "All",
            type: "all"
        },
        {
            text: "Active",
            type: "active"
        },
        {
            text: "Completed",
            type: "completed"
        }
    ]




    const clearCompleted = () => {
        setItems(items => items.filter(item => item.status !== "completed"))
    }

    return (
        <div className="w-[90%] max-w-[450px] mb-[50px] bg-white shadow-xl">
            <form onSubmit={submitTodo} className="relative">
                <div className="absolute h-full flex items-center justify-center pl-[15px]">
                    <FiChevronDown size={25} color="#E6E6E6" />
                </div>
                <input
                    value={val}
                    onChange={(e) => {
                        setVal(e.target.value)
                        setErr(false)
                    }}
                    className={`w-full p-[15px] pl-[55px] outline-0 placeholder:italic text-[16px] placeholder-[#cfcfcf] ${err ? "placeholder-red-400 border-b border-red-400" : ""
                        }`}
                    placeholder="What needs to be done?"
                />
            </form>



            <div
                style={{ boxShadow: "0 -2px 3px -1px rgba(0,0,0,0.1)" }}
            >
                {visibleItems.map((item: Item) =>
                    <TodoItem item={item} key={item.id} onChangeTask={onChangeTask} />
                )}
            </div>


            <div className="p-[15px] flex justify-between">
                <p className="text-[12px] text-[#00000080]"> {items.filter(item => item.status === "active").length} items left</p>

                <div className="flex items-center justify-between gap-[6px]">
                    {filterButtons.map((btn) =>
                        <button
                            onClick={() => filterItems(btn.type)}
                            className={`text-[12px]  rounded-[5px] px-[5px] cursor-pointer border-[1px] text-[#00000080]  hover:text-black ${btn.type === activeFilBtn ? "border-[#e1bfbc]" : "border-white"}`}
                        >
                            {btn.text}
                        </button>
                    )}
                </div>


                <button onClick={clearCompleted} className="text-[12px] cursor-pointer  text-[#00000080] hover:text-black">Clear completed</button>
            </div>
        </div>
    )
}

export default TodoBox
