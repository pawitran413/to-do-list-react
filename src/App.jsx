import { useState, useEffect } from "react";
import Button from "./components/ui/Button";
import TodoList from "./components/todo/TodoList";

function App() {
	const [tasks, setTasks] = useState(
		() => JSON.parse(localStorage.getItem("tasks")) || []
	);
	const [inputValue, setInputValue] = useState("");

	useEffect(() => {
		localStorage.setItem("tasks", JSON.stringify(tasks));
	}, [tasks]);

	const handleAddTask = (event) => {
		event.preventDefault();
		if (!inputValue.trim()) return;

		const data = {
			id: Date.now(),
			name: inputValue,
			isDone: false,
		};
		setTasks([...tasks, data]);
		setInputValue("");
	};

	const handleRemoveTask = (id) => {
		setTasks(tasks.filter((i) => i.id != id));
	};

	const handleTaskDone = (task) => {
		setTasks(
			tasks.map((item) =>
				item.id == task.id ? { ...item, isDone: !task.isDone } : item
			)
		);
	};

	return (
		<>
			<div className="px-4 flex justify-center items-center h-screen bg-[#f3f4f6]">
				<div className="p-6 bg-white w-full rounded-2xl shadow max-w-md">
					<h1 className="text-2xl font-bold mb-6 text-[#0f1729]">My Tasks</h1>
					<form onSubmit={handleAddTask} className="flex gap-2">
						<input
							type="text"
							name="task"
							id="task"
							value={inputValue}
							onChange={(e) => setInputValue(e.target.value)}
							placeholder="What needs to be done?"
							className="border-2 border-[#e5e7eb] rounded-lg h-12 px-5 flex-1 focus:outline-0 focus:border-[#3c83f6]"
						/>
						<Button type="submit">Add</Button>
					</form>

					<TodoList
						tasks={tasks}
						handleTaskDone={handleTaskDone}
						handleRemoveTask={handleRemoveTask}
					/>
				</div>
			</div>
		</>
	);
}

export default App;
