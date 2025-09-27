import { useState } from 'react';
import './App.css';

function getRandomAnimal() {
  const animals = ['bird', 'cat', 'cow', 'dog', 'gator', 'horse'];

  return animals[Math.floor(Math.random() * animals.length)];
}

function App() {
  const [animals, setAnimals] = useState(0);
  const handleClick = () => {
    setAnimals([...animals, getRandomAnimal]);
  };

  return (
    <div>
      <button onClick={handleClick}>Add Animal</button><br />
      <div>{animals}</div>
    </div>
  );
}

export default App;
