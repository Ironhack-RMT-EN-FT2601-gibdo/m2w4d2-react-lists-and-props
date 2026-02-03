function Container(props) {
  console.log(props)
  return (
    <div style={{backgroundColor: "green", padding: "20px", border: "solid lightgreen 3px"}}>
      
      <h1>This is the container</h1>

      {props.children}

    </div>
  )
}
export default Container