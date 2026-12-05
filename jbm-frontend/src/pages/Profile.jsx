import { NavLink , Navigate, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";



const colours = {
	pageBg: "#FFDC73",
	heading: "#FFCB30",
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


<div className="min-h-screen flex flex-col gap-20 align-items items-center shadow-lg p-10">
	<div className= "flex justify-between">
		<div className="rounded-xl flex items-center justify-center w-60 h-60 text-5xl
			 font-bold mb-6" style= {{ color: colours.heading , backgroundColor: colours.pageBg, 
			 	border: "4px solid black", fontFamily: "stencil"}}>
			{letter} </div>
		<div className="absolute top-6 right-6 text-bold" style = {{ color: colours.pageBg , opacity: 0.9, fontSize: "1.5rem",
		fontFamily: "Georgia,Serif"}}> JBMCodeInsights </div>
	</div>
	<div className="space-y-6">
		<div>
			<h3 classname="text-lg font-bold text-black" style={{ opacity: 0.8}}>
				Username
			</h3>
			<p className= "text-lg font-semibold text-black"> {username} </p>
		</div>

		<div>
			<h3 className="text-lg font-bold text-black" style={{ opacity: 0.8}}>
				User Email
			</h3>
			<p className= "text-lg font-semibold text-black"> {useremail} </p>
		</div>
	</div>

	<button type="button" onClick= { ()=> navigate("/editProfile")} className="rounded-full border-[#E0115F] text-black" style={{
		backgroundColor: colours.pageBg}}> 
		Edit Profile
	</button>
</div>





);



}
export default Profile;