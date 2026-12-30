import './App.css'
import {useForm} from 'react-hook-form'
function App() {
  const {register,handleSubmit,formState:{errors,isSubmitting}} = useForm()
  async function formSubmit(data){
    await new Promise((resolve)=>{
      setTimeout(()=>{
        console.log(data)
        resolve()
      },3000)
    })
  }
  return (
   <>
   <form style={{marginTop:'300px'}} onSubmit={handleSubmit(formSubmit)}>
    <label htmlFor="name">Name</label>
    <input className={errors.name?'nameError':''} style={{padding:'20px'}} type='text' id='name' {...register('name',{
      required:'Enter your name',
      minLength:{value:4,message:'Name should be more than 4 characters'},
    })}/>
    <p className='errmsg'>{errors.name?.message}</p>
    <br />
    <label htmlFor="age">Age</label>
    <input style={{padding:'20px'}} type="number" id='age' {...register('age',{required:'Enter your age'})} />
    <p>{errors.age?.message}</p>
    <br />
    <button type='submit' disabled={isSubmitting} value={isSubmitting?'Submitting':'submit'} >Submit</button>
   </form>
   </>
  )
}

export default App
