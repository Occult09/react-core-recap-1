import Actor from './Actor'
import './App.css'
import Singer from './Singer'
import Todo from './Todo'

function App() {

  const actors = ['Sakib', 'Raj', 'Jasim', 'Rubel']
  const singers = [
    { name: 'Dr. Mahfuzur Rahman', age: 68 },
    { name: 'Eva Rahman', age: 30 },
    { name: 'Shuvro Dev', age: 58 },
    { name: 'Pritom', age: 28 }
  ]

  return (
    <>
      <h1>Vite + React</h1>

      {
        singers.map(singer =><Singer singer={singer}></Singer>)
      }

      {
        actors.map(actor => <Actor name={actor}></Actor>)
      }
      {/* <Todo task='Learn React' isDone={true}></Todo>
      <Todo task='Explore core concepts' isDone={false}></Todo> */}
      <Device name='Mobile' price='55k'></Device>
      <Device name='Laptop' price='80k'></Device>
      <Device name='Watch' price='3k'></Device>
      <Person></Person>
      <Student grade='7' score='99'></Student>
      <Student grade='10' score='80'></Student>
      <Student grade='12' score='50'></Student>
      <Developer></Developer>
    </>
  )
}

function Device(props) {
  return (
    <div>
      <h2>This device is: {props.name}</h2>
      <p>Price: {props.price}</p>
    </div>
  )
}

function Person() {
  const name = 'Occult'
  const age = 25
  return (
    <h3>I am {name} and age is {age}!</h3>
  )
}

function Student({ grade = '1', score = '0' }) {
  return (
    <div className='student'>
      <h3>This is a student</h3>
      <p>Grade: {grade}</p>
      <p>Score: {score}</p>
    </div>
  )
}

function Developer() {
  // css object
  const developer = {
    margin: '20px',
    padding: '20px',
    border: '2px solid purple',
    borderRadius: '10px'
  }
  return (
    <div style={developer}>
      <h5>developer</h5>
      <p>coding...</p>
    </div>
  )
}

export default App
