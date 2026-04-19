import { themeConfig } from "../../contexts/theme"
import { ThemeContext } from "../../contexts/ThemeContext"
import { useContext, type FormEvent } from "react";

interface TodoInputProps {
    addTodo: (event: FormEvent<HTMLFormElement>) => void

}

const TodoForm = ({addTodo}: TodoInputProps) => {
    const { theme } = useContext(ThemeContext);

    return (
        <form className="relative mb-10" onSubmit={addTodo}>
            <span className={`w-6 h-6 absolute border ${themeConfig[theme].todo.borderColor} top-1/2 transform -translate-y-1/2 left-6 rounded-full`}></span>

            <input type="text" placeholder="Create a new todo..." name="todo"
                className={`${themeConfig[theme].todo.backgroundColor} w-full ${themeConfig[theme].todo.textColor} rounded-md py-6 pl-16 outline-none text-lg`}
            />
        </form>
    )
}

export default TodoForm