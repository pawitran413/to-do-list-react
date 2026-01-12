const TodoItem = ({ task, handleTaskDone, handleRemoveTask }) => {
	return (
		<div className="flex justify-between items-center h-14 px-4 hover:bg-[#f3f4f680] group transition-colors duration-100 border-b border-b-black/20 last:border-0">
			<div className="flex gap-3">
				<button
					onClick={() => handleTaskDone(task)}
					className={`w-6 h-6 rounded-full cursor-pointer ${
						task.isDone ? "bg-[#21c45d]" : "border-2 border-[#6b728066]"
					}`}
				></button>
				<span className={task.isDone ? "line-through text-[#6b7280]" : ""}>
					{task.name}
				</span>
			</div>

			<button
				onClick={() => handleRemoveTask(task.id)}
				className="px-3 bg-amber-400 rounded-full cursor-pointer invisible group-hover:visible transition-all duration-50"
			>
				Hapus
			</button>
		</div>
	);
};

export default TodoItem;
