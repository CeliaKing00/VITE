import { Header } from './components/Header';
import { Board } from './features/tasks/Board';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header projectName="TaskFlow Teams" />
      <Board projectId={1} />
    </div>
  );
}