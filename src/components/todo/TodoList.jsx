import TodoItem from "./TodoItem";

const TodoList = ({ tasks, handleTaskDone, handleRemoveTask }) => {
	if (tasks.length == 0) {
		return (
			<div className="flex flex-col items-center mb-9 text-center mt-11">
				<h3 className="text-lg font-medium my-1 text-[#0f1729]">
					No tasks yet
				</h3>
				<p className="text-sm text-[#6b7280]">Add one to get started!</p>
			</div>
		);
	}

	return (
		<div className="mt-9">
			{tasks.map((task) => (
				<TodoItem
					key={task.id}
					task={task}
					handleTaskDone={handleTaskDone}
					handleRemoveTask={handleRemoveTask}
				/>
			))}
		</div>
	);
};

export default TodoList;
