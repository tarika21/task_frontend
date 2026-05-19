

import { useEffect, useState } from "react";
import API from "../services/api";

import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

const Dashboard = ({ user }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  const getToken = async () => {
    return await user.getIdToken();
  };

  const fetchTasks = async () => {
    try {
      setLoading(true);

      const token = await getToken();

      const res = await API.get("/tasks", {
        headers: { Authorization: token },
      });

      setTasks(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const createTask = async (taskData) => {
    try {
      const token = await getToken();

      const res = await API.post("/tasks", taskData, {
        headers: { Authorization: token },
      });

      setTasks((prev) => [res.data, ...prev]);
    } catch (error) {
      console.log(error);
    }
  };

  const updateTaskStatus = async (id, status) => {
    try {
      const token = await getToken();

      const res = await API.put(
        `/tasks/${id}`,
        { status },
        { headers: { Authorization: token } }
      );

      setTasks((prev) =>
        prev.map((task) =>
          task._id === id ? res.data : task
        )
      );
    } catch (error) {
      console.log(error);
    }
  };

  const deleteTask = async (id) => {
    try {
      const token = await getToken();

      await API.delete(`/tasks/${id}`, {
        headers: { Authorization: token },
      });

      setTasks((prev) =>
        prev.filter((task) => task._id !== id)
      );
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (user) fetchTasks();
  }, [user]);

  return (
    <div>
      <TaskForm createTask={createTask} />

      {loading ? (
        <p>Loading tasks...</p>
      ) : (
        <TaskList
          tasks={tasks}
          updateTaskStatus={updateTaskStatus}
          deleteTask={deleteTask}
        />
      )}
    </div>
  );
};

export default Dashboard;