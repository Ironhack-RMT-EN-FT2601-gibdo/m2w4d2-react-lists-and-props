import Characters from "./components/Characters"
import Container from "./components/Container"
import Lists from "./components/Lists"
import Menu from "./components/Menu"

import ReactPlayer from 'react-player'
import { ClimbingBoxLoader } from "react-spinners";

import Draggable from "react-draggable"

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

      {/* <Draggable>
        <div>
          
        </div>
      </Draggable> */}

          <button className="button">Click</button>

      <hr />

      <ClimbingBoxLoader color={"red"}/>

      <br />
      <br />
      <br />
      <br />


      <ReactPlayer src={'https://www.youtube.com/watch?v=LXb3EKWsInQ'} controls={true}/>

    </>
  )
}

export default App
