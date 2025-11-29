

export function Title(props) {
   const len =props.len
const style={
    fontSize:len
}
  

    return (
        <header>
           
            <h1 >welcome to the liberary</h1>
            <h2 style={style}>Here is a list of books for loan:</h2>
        </header>
    )
}