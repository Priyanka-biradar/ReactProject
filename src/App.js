import './App.css';
import Functional from './components/Functional';
import Condition from './components/Condition';
import Counter from './components/Counter';
import Message from './components/Message';
import React, { useState, useEffect } from 'react';
import Github from './components/Github';
import  Screen from './components/Screen';

// // Stopwatch component
// function Stopwatch() {
//   const [seconds, setSeconds] = useState(0);
//   const [isRunning, setIsRunning] = useState(false);

//   useEffect(() => {
//     let interval;

//     if (isRunning) {
//       interval = setInterval(() => {
//         setSeconds((prevTime) => prevTime + 1);
//       }, 1000);
//     } else {
//       clearInterval(interval);
//     }

//     return () => clearInterval(interval); // Cleanup
//   }, [isRunning]);

//   const formatTime = () => {
//     const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
//     const secs = String(seconds % 60).padStart(2, '0');
//     return `${mins}:${secs}`;
//   };

  // return (
  //   <>
    {/* // <div style={styles.container}>
    //   <h1>⏱️ Stopwatch</h1>
    //   <div style={styles.time}>{formatTime()}</div>
    //   <div style={styles.buttons}>
    //     <button onClick={() => setIsRunning(true)} style={styles.button}>Start</button>
    //     <button onClick={() => setIsRunning(false)} style={styles.button}>Stop</button>
    //     <button onClick={() => { setSeconds(0); setIsRunning(false); }} style={styles.button}>Reset</button>
    //   </div>
    // </div> */}
  //   </>
  // );


// App component (must be outside of Stopwatch)
function App() {
  return (
    <>
      {/* <Stopwatch /> */}
      {/* You can include other components below */}
      {/* <Condition value={true} /> */}
      {/* <Counter /> */}
      {/* <Message /> */}
      {/* <Counter/>
      <Message/> */}
      {/* <Github username="Priyanka-biradar"/> */}
      <Screen/>
    </>
  );
}

// const styles = {
//   container: {
//     textAlign: 'center',
//     marginTop: '100px',
//     fontFamily: 'Arial, sans-serif',
//   },
//   time: {
//     fontSize: '48px',
//     marginBottom: '20px',
//     fontWeight: 'bold',
//   },
//   buttons: {
//     display: 'flex',
//     justifyContent: 'center',
//     gap: '20px',
//   },
//   button: {
//     padding: '10px 20px',
//     fontSize: '16px',
//     cursor: 'pointer',
//     borderRadius: '8px',
//     border: 'none',
//     backgroundColor: '#007bff',
//     color: 'white',
//   }
// };

export default App;
