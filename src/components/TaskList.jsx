const TaskList = ({
  tasks,
  updateTaskStatus,
}) => {
  return (
    <div>
      {tasks.map((task) => (
        <div
          key={task._id}
          className="task-card"
        >
          <h3>{task.title}</h3>

          <p>{task.description}</p>

          <select
            value={task.status}
            onChange={(e) =>
              updateTaskStatus(
                task._id,
                e.target.value
              )
            }
          >
            <option>Planned</option>

            <option>
              In Progress
            </option>

            <option>Complete</option>
          </select>
        </div>
      ))}
    </div>
  );
};

export default TaskList;