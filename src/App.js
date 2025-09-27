import logo from './logo.svg';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const handleClick = () => {
    console.log('Button was clicked');
  };
  return (
    <div>
      <button onClick={handleClick}>Add Animal</button><br />
      Animals to show : 0
    </div>
  );
}

export default App;
