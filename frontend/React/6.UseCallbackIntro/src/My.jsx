function My({hello}){
  return(
    <button onClick={()=>{hello()}}>I am Child Component fun ref change when parent comp rerender</button>
  )
}
export default My