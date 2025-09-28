import { useNavigate } from 'react-router-dom';
import TaskForm from '../components/TaskForm';
import { createTask } from '../api';

const NewTaskPage = () => {
  const navigate = useNavigate();

  const handleSubmit = async data => {
    await createTask(data);
    navigate('/', { state: { refresh: true } });
  };

    const cancel = () => {
        navigate(-1)
    }

  return (
    <div className="container py-5">
      <h2 className="mb-4">Add New Task</h2>
      <TaskForm onCancel={cancel} onSubmit={handleSubmit} />
    </div>
  );
};

export default NewTaskPage;
