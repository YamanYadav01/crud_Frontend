import React, { useEffect, useState } from "react";
import Button from 'react-bootstrap/Button';
import './userData.css'
import axios from "axios";
import { useNavigate } from "react-router-dom";
import API_URL from "../api/config";

const ShowUserData = ()=>{
    const [userData, setUserData] = useState([])
    const navigate = useNavigate();

    useEffect(()=>{
        const fetchdata = async()=>{
          await axios.get(`${API_URL}/user/userdata`)
            .then((res)=>{
                console.log("userData: ",res)
                setUserData(res.data.data)
                console.log("userdata: ", userData)
            })
            .catch((err) => {
        console.error(err);
      });
        }
        fetchdata();
    },[])

    const handleDelete = async(e)=>{
        try{

            const userDeleteId = e.target.id;
            await axios.delete(`${API_URL}/user/userdeletedata/${userDeleteId}`);
       
           //  filter
           setUserData((prev) => {
      const updated = prev.filter((user) => user._id !== userDeleteId);
      console.log("Updated Data:", updated);
      return updated;
    });

        }

     catch (err) {
    console.error(err);
  }
    }

    const handleNavigate = (updateUserId)=>{
        navigate(`/update/${updateUserId}`,
           { state:{userData}}
        ); 
    }

    function handleNavi(){
        navigate(`/`)
    }
    return(
        <>
        <div className="homeBtn">
             <Button variant="primary" size="lg"  onClick={handleNavi}> 
               ← Back To Home
            </Button>
        </div>
        <div className="main-conatiner">
            <h2 className="profile-head">All User's Profile Data</h2>
            <div className="data-container">
                <div>FirstName</div>
                <div>LastName</div>
                <div>Gander</div>
                <div>Delete</div>
                <div>Edit</div>
            </div>
            <br />
            <div>
                {userData&&userData.map((data,index)=>(
                    <>
                    <div className="data-container">
                    <div>{data.firstname}</div>
                    <div>{data.lastname}</div>
                    <div>{data.gender}</div>
                    <div><Button variant="danger" onClick={handleDelete} id={data._id}>Delete</Button></div>
                    <div><Button variant="primary" onClick={() => handleNavigate(data._id)}>Edit</Button></div>
                    </div>
                    </>
                ))}
            </div>
        </div>
        </>
    )
}
export default ShowUserData;