import { IoCheckmark } from "react-icons/io5"
import type { Item } from "./TodoBox"

type Props = {
    item: Item,
    onChangeTask: (id: number) => void
}

const TodoItem = ({ item, onChangeTask }: Props) => {
    let completed = item.status === 'completed'
    return (
        <div 
        onClick={()=>onChangeTask(item.id)}
        className="border-b-1 overflow-hidden select-none cursor-pointer border-b-[#00000020] py-[12px] flex">
            <div className="h-full flex items-center justify-center min-w-[55px]">
                <div className={`w-[25px] h-[25px] rounded-full border-[1px] border-black flex items-center justify-center ${completed && "border-green-800"}`}>
                    {completed && <IoCheckmark size={20} color="#7EC3B3" />}
                </div>
            </div>
            <p className={`text-[16px] break-all font-thin ${completed && "line-through opacity-30"}`}>{item.text}</p>
        </div>
    )
}

export default TodoItem