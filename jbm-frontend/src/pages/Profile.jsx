import { NavLink , Navigate, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";



const colours = {
	pageBg: "#6E3000",
	heading: "#FFDC73",
};

function Profile(){
	const [letter,setLetter] = useState("");
	const [username,setUsername] = useState("");
	const [useremail, setUseremail] = useState("");

	const token = localStorage.getItem("token");
	const navigate = useNavigate();

	const getProfile = async () =>{
		try{
		const res = await axios.get(
			"http://127.0.0.1:8000/user/profile",
			{
				headers: { Authorization: `Bearer ${token}`},
			}
		);
		setUsername(res.data.username);
		setUseremail(res.data.email)
		setLetter(username[0]);
	} catch(err){
		console.log(err);
	}
	};


useEffect(()=>{
	getProfile();
} , []);


return(
	<div 
		className= "min-h-screen flex flex-col items-center pt-24"
		style = {{ backgroundColor: "#FFF8D6" }}>

	<div className="flex flex-col items-center gap-10">

		<h1 className="text-center" style = {{ color: colours.pageBg , 
		opacity: 0.7, fontSize: "1.5rem",fontFamily: "Georgia,serif", fontWeight: "bold"}}> Profile Page </h1>

			<div className="rounded-xl flex items-center justify-center w-60 h-40" 
					style= {{ backgroundColor: colours.heading, 
					 	border: "4px solid black"}}>
					 <p className="text-8xl font-bold mb-6" style= {{color: colours.pageBg ,fontFamily: "Stencil"}}>
								{letter} 
					</p>
			</div>
			
			<div className="flex flex-col gap-10">
				<div>
					<h3 classname="text-lg  text-black" style={{ opacity: 0.8}}>
						Username
					</h3>
					<p className= "text-lg font-bold text-black"> {username} </p>
				</div>

				<div>
					<h3 className="text-lg text-black" style={{ opacity: 0.8}}>
						User Email
					</h3>
					<p className= "text-lg font-bold text-black"> {useremail} </p>
				</div>
			</div>

			<button type="button" onClick= { ()=> navigate("/editProfile")} className="rounded-xl 
				border-[#6E3000] w-25 border-2 px-8 py-3 text-black" style={{
				backgroundColor: "#FFF8D6"}}> 
				Edit Profile
			</button>
		</div>	
</div>





);



}
export default Profile;