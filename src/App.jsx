import Characters from "./components/Characters"
import Container from "./components/Container"
import Lists from "./components/Lists"
import Menu from "./components/Menu"

function App() {

  return (
    <>
      {/* <Lists /> */}

      {/* <Characters /> */}

      {/* <Menu /> */}

      <Container text="potato">
        <div>
          <h3>Potato!</h3>
          <h2>This is so cool!</h2>
        </div>
      </Container>

      <Container>
        <Menu />
      </Container>

      {/* props.children points to ALL the information or JSX structure passed between the opening and closing tag of the component invocation */}
    </>
  )
}

export default App
