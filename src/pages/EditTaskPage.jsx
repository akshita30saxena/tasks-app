import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import TaskForm from '../components/TaskForm';
import { getTaskById, updateTask } from '../api';

const EditTaskPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);

  useEffect(() => {
    getTaskById(id).then(setTask);
  }, [id]);

  const handleSubmit = async data => {
    await updateTask(id, data);
    navigate('/', { state: { refresh: true } });
  };

  const cancel = () => {
    navigate(-1)
  }

  return (
    <div className="container py-5">
      <h2 className="mb-4">Edit Task</h2>
      {task ? <TaskForm onCancel={cancel} onSubmit={handleSubmit} initialData={task && task[0]} /> : <p>Loading...</p>}
    </div>
  );
};

export default EditTaskPage;
