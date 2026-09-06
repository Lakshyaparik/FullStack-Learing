function New({hello2}){
  return(
    <>
    <button onClick={()=>hello2()}>I am child Comp my fun ref is not change when parent rerender</button>
    </>
  )
}
export default New