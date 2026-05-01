import { useEffect, useState } from 'react';
import './registration.css'
import Button from 'react-bootstrap/Button';
import { Link, useLocation, useParams } from "react-router-dom";
import axios from 'axios'
import API_URL from '../api/config';
const RegistrationForm = ()=> {
  const updateUserId = useParams();
  const location = useLocation();
  const userData = location.state?.userData;
   console.log("userdata: ", userData)
  console.log("useparama: " ,updateUserId )
  const [data, setFormData] = useState({
    firstname:"",
    lastname:"",
    email:"",
    phone:"",
    gender:"",
    dob:"",
    hobbies:""
  });

   const [searchdata , setSearchData] = useState('')

   const handleChange = (e)=>{
           const {name,value}  = e.target

           setFormData((prev)=>({
            ...prev , 
           [name]: value
           }))
   }

  const handleSubmit = async(e)=>{
     e.preventDefault()
     console.log("handleSubmit")
     const formdata = new FormData(e.target)
     const obj = Object.fromEntries(formdata.entries())
     console.log(obj)

     await axios.post(`${API_URL}/user/registration`, obj,)
  .then((res) => {
    console.log(res.data);
    alert(res.data.message)
  })
  .catch((err) => {
    console.error(err);
  });

  setFormData({
    firstname:"",
    lastname:"",
    email:"",
    phone:"",
    gender:"",
    dob:"",
    hobbies:""
  })
  }

  const handleUpdate = async(e)=>{
    e.preventDefault()
    const data  = new FormData(e.target)
    const obj = Object.fromEntries(data.entries())
    console.log("handleUpdate ", obj)
        await axios.put(`http://localhost:3000/user/updatedata/${updateUserId.id}`, obj)
        .then((res)=>{
          console.log(res)
        })
  }

  return (
    <>
    <div className='view'>
    <Button variant="primary" size="lg">
            <Link to='/viewdata' className='view'>View Profiles →</Link>
    </Button>
    </div>
      <h2 className='profileHeader'>Create User Profile</h2>
    <div className='form_container'>
      <form className='form_box'  onSubmit={updateUserId.id ? handleUpdate : handleSubmit}>
        <div className='box_area'>
          <label htmlFor="">First Name : </label>
          <input type="text"  className='inptBox' name='firstname' onChange={handleChange} value={updateUserId.id ? userData[0].firstname:data.firstname} placeholder='enter first name' />
        </div>
        <div className='box_area'>
          <label htmlFor="">Last Name : </label>
          <input type="text" className='inptBox' name='lastname' onChange={handleChange} value={updateUserId.id ? userData[0].lastname:data.lastname} placeholder='enter last name'/>
        </div>
        <div className='box_area'>
          <label htmlFor="">Email : </label>
          <input type="email" className='inptBox' name='email' onChange={handleChange} value={updateUserId.id ? userData[0].email:data.email} placeholder='enter email'/>
        </div>
        <div className='box_area'>
          <label htmlFor="">Phone No : </label>
          <input type="number" className='inptBox' name='phone' onChange={handleChange} value={updateUserId.id ? userData[0].phone:data.phone} placeholder='enter phone no.'/>
        </div>
        <div className='box_area'>
          <label htmlFor="">Gender : </label>
          <div>
          <label htmlFor="male">Male</label>&nbsp;
          <input type="radio" id='male' name='gender' value={'male'} checked={updateUserId.id &&userData[0].gender=='male'}/>&nbsp;&nbsp;
          <label htmlFor="female">Female</label>&nbsp;
          <input type="radio" id='female' name='gender' value={'female'} checked={updateUserId.id &&userData[0].gender=='female'}/>&nbsp;&nbsp;
          <label htmlFor="other">Other</label>&nbsp;
          <input type="radio" id='other' name='gender' value={'other'} checked={updateUserId.id &&userData[0].gender=='other'}/>
          </div>
        </div>
        <div className='box_area'>
          <label htmlFor="">Date of Birth : </label>&nbsp;
          <input type="date" name='dob' onChange={handleChange} value={updateUserId.id ? userData[0].dob:data.dob} className='inptBox'/>
        </div>
        <div className='box_area'>
          <label htmlFor="">Hobbies : </label>&nbsp;
          <select name="hobbies" id="" className='inptBox' onChange={handleChange} value={updateUserId.id? userData[0].hobbie:data.hobbies}>
            <optgroup>
              <option value="">Select Hobbies</option>
              <option value="Cricket">Cricket</option>
              <option value="Football">Football</option>
              <option value="Tanish">Tanish</option>
              <option value="BadMinton">BadMinton</option>
              <option value="Singing">Singing</option>
              <option value="Dance">Dance</option>
            </optgroup>
          </select>
        </div>
        <br />
        <div className='svBtn'>
          {
            updateUserId.id?
            <Button variant="info"  type='submit'>Update</Button>:
             <Button type='submit' variant="primary" className='profileBtn'>Create Profile</Button>
          }
        </div>
      </form>
    </div>
    </>
  );
}

export default RegistrationForm;