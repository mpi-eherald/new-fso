const Hello = (props) => {
  return (
    <h1>Hello, {props.name}</h1>
  )
}

const App = () => {
  const friends = [ 'Peter', 'Maya' ]
  
  return (
    <>
    <p>{friends}</p>
    </>
  )
}

export default App
