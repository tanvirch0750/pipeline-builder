import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import { ThemeToggle } from './components/ThemeToggle';
import { useTheme } from './contexts/ThemeContext';
import './styles/pipeline.css';
import { useStore } from './store';

function App() {
  const { theme } = useTheme();
  const { nodes, edges } = useStore();

  console.log('Current nodes:', nodes);
  console.log('Current edges:', edges);

  return (
    <div className={`app-container ${theme}`}>
      <div className="theme-toggle-container">
        <ThemeToggle />
      </div>
      <PipelineToolbar />
      <PipelineUI />
      <SubmitButton />
    </div>
  );
}

export default App;
