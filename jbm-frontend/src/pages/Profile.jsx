import { NavLink , Navigate, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import "../css/login.css"



const colours = {
	pageBg: "#6E3000",
	heading: "#FFDC73",
};

function Profile(){
	const [username,setUsername] = useState("");
	const letter = username.length>0? username.charAt(0).toUpperCase(): "";
	const [useremail, setUseremail] = useState("");
	const [best_c, setBest_c] = useState(0.0);
	const [best_m, setBest_m] = useState(0.0);
	const [edit,setEdit] = useState(false);
	const [deleteAcc,setDeleteAcc] = useState(false);
	const [changeName, setChangeName] = useState("");
	const [changeEmail, setChangeEmail] = useState("");
	const [oldPass, setOldPass] = useState("");
	const [newPass, setNewPass] = useState("");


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
		setUseremail(res.data.email);
	} catch(err){
		console.log(err);
	}
	};

	const getBestScores = async()=>{
		try{
			const res = await axios.get(
				"http://127.0.0.1:8000/analyse/best_scores",
				{
					headers: { Authorization: `Bearer ${token}`},
				}
			);

			setBest_c(res.data.best_c_score);
			setBest_m(res.data.best_m_score);
		}catch(err){
			console.log(err);
		}
	};

	const handleDelete = async() =>{
		try{
			const res = await axios.get(
				"http://127.0.0.1:8000/user/delete_acc",
				{
					headers: { Authorization: `Bearer ${token}`},
				}
			);
			setDelete(false);
			localStorage.removeItem("token");
		}catch(err){
			alert(err);
			console.log(err);
		}
	};

	const handleUpdateName = async() => {
		try{
			const request_body={
				username: changeName
			};

			const res = await axios.post(
				"http://127.0.0.1:8000/user/username",
				request_body,
				{
					headers: {Authorization: `Bearer ${token}`},
				}
			);
		} catch(err){
			alert(err);
			console.log(err);
		}
	};


	const handleUpdateEmail = async() => {
		try{
			const request_body = {
				user_email: changeEmail
			};
			const res = await axios.post(
				"http://127.0.0.1:8000/user/useremail",
				request_body,
				{
					headers: {Authorization: `Bearer ${token}`},
				}
			);
		} catch(err){
			alert(err);
			console.log(err);
		}
	};

	const handleUpdatePassword = async() => {
		try{
			const request_body = {
				old_pass: oldPass,
				new_pass: newPass
			};
			const res = await axios.post(
				"http://127.0.0.1:8000/user/user_password",
				request_body,
				{
					headers: {Authorization: `Bearer ${token}`},
				}
			);
		} catch(err){
			alert(err);
			console.log(err);
		}
	};


useEffect(()=>{
	getProfile();
	getBestScores();
} , []);


return(
	<div 
		className= "min-h-screen"
		style = {{ backgroundColor: "#FFF8D6" }}>
		<h1 className="text-center mb-10 " style = {{ color: colours.pageBg , 
		opacity: 0.7, fontSize: "1.5rem",fontFamily: "Georgia,serif", 
		fontWeight: "bold", opacity: 0.7}}> Profile Page </h1>

		<div className="flex justify-center items-start gap-50 mt-32">

			<div className="flex flex-col gap-20 align-center items-center">
				<div className="flex flex-col gap-15 align-center items-center">	
				<div>
					<h2 className="text-center text-lg  text-black" style={{ fontFamily: "Georgia,serif",opacity: 0.8}}>
						Username
					</h2>
					<p className= " text-center text-lg font-bold text-black" 
						style={{ fontFamily: "Georgia,serif",opacity: 0.8}}> 
						{username} </p>
				</div>

				<div>
					<h3 className="text-center text-lg text-black" style={{ fontFamily: "Georgia,serif",opacity: 0.8}}>
						User Email
					</h3>
					<p className= "text-center text-lg font-bold text-black"
					style={{ fontFamily: "Georgia,serif",opacity: 0.8}}> {useremail} </p>
				</div>
			</div>

				<div className="flex flex-col gap-8">

				  <div className="rounded-lg bg-[#FFDC73] shadow-lg w-[260px] p-6">
				    <h4 className="text-center font-bold text-black" style={{ fontFamily: "Georgia,serif",opacity: 0.8}}>
				      Best Complexity Score 🏆
				    </h4>

				    <p className="text-center font-bold text-black text-lg" style={{ fontFamily: "Georgia,serif",opacity: 0.8}}>
				      {best_c}
				    </p>
				  </div>

				  <div className="rounded-lg bg-[#FFDC73] shadow-lg w-[260px] p-6">
				    <h4 className="text-center font-bold text-black" style={{ fontFamily: "Georgia,serif",opacity: 0.8}}>
				      Best Maintainability Score 🏆
				    </h4>

				    <p className="text-center font-bold text-black text-lg" style={{ fontFamily: "Georgia,serif",opacity: 0.8}}>
				      {best_m}
				    </p>
				  </div>

				</div>
			</div>
			<div className="min-h-screen w-[2px]"
				style={{backgroundColor: "#6E3000", opacity: 0.6}} />

			<div className="flex flex-col items-center gap-10">
				<div className="rounded-xl flex items-center justify-center w-60 h-40" 
					style= {{ backgroundColor: colours.heading, 
					 	border: "4px solid black"}}>
					 <p className="text-8xl font-bold mb-6" style= {{color: colours.pageBg,fontFamily: "Georgia,serif"}}>
								{letter}
					</p>
				</div>

				<button type="button" onClick= {()=>setEdit(true)} className="rounded-xl 
				border-[#6E3000] w-20 border-2 px-8 py-3 text-black hover:text-white cursor-pointer" style={{
				backgroundColor: "#FFF8D6", fontFamily: "Georgia,serif"}}> 
				Edit Profile
				</button>

				<button type="button" onClick= {()=> setDeleteAcc(true)} className="rounded-xl 
				border-[#6E3000] w-25 border-2 px-8 py-3 text-white hover:text-white cursor-pointer" style={{
				backgroundColor: "#FF0000" , fontFamily: "Georgia,serif"}}> 
				Delete Account
				</button>
			</div>
			
		</div>	

{ edit && (

	<div className= "fixed inset-0 bg-black/40 flex justify-center items-center z-50">
		<div className="relative bg-[#FFF8D6] rounded-3xl shadow-xl w-[600px] h-[700px] p-8 
						flex flex-col gap-5">
						<button className="bg-[#FFF8D6] absolute top-6 right-6 text-gray cursor-pointer" 
							style={{opacity:0.7}}
							onClick= { ()=> setEdit(false)}> X </button >
						<h3 className="text-center text-xl font-bold mb-10" 
							style={{ fontFamily: "Georgia,serif",color: colours.pageBg, opacity:0.6}}> 
							Edit Profile </h3>
						<div className="flex flex-col gap-6 justify-center items-center">
						<label className=" font-semibold" 
							style={{ fontFamily: "Georgia,serif",color: colours.pageBg, opacity:0.6}}>
							Update Username ?
						</label>
						<input type="text" placeholder={username} value={changeName} 
							onChange={(e)=>setChangeName(e.target.value)} 
							className="text-center rounded-lg bg-[#FFCB30] p-2 w-100 h-12 text-white"
							style={{ fontFamily: "Georgia,serif", opacity:0.7}}/>
						</div>
						<div className="flex justify-end">
							<button type="button" onClick={handleUpdateName} className="rounded-xl text-[#6E3000]
								bg-[#FFCB30] px-6 py-2 w-22" 
								style={{ fontFamily: "Georgia,serif", opacity: 0.6}}> Update Username </button>
						</div>

						<div className="flex flex-col gap-6 justify-center items-center">
							<label className="text-center font-semibold"
								style={{fontFamily: "Georgia,serif",color:colours.pageBg, opacity:0.6}}>
								Update Email ?
							</label>
							<input type="text" placeholder={useremail} value={changeEmail}
								onChange={(e)=> setChangeEmail(e.target.value)} 
								className="text-center rounded-lg bg-[#FFCB30] p-2 w-100 h-12 text-white"
								style={{fontFamily: "Georgia,serif",opacity:0.7}}/>
							</div>
							<div className="flex justify-end">
								<button type="button" onClick={handleUpdateEmail} className="rounded-xl text-[#6E3000]
								bg-[#FFCB30] px-6 py-2 w-22"
								style={{ fontFamily: "Georgia,serif",opacity: 0.6}} > Update Email </button>
					</div>

						<div className="flex flex-col gap-6 justify-center items-center">
							<label className="text-center font-semibold"
								style={{fontFamily: "Georgia,serif",color:colours.pageBg, opacity:0.6}}>
								Update Password ?
							</label>
							<input type="password" placeholder="Enter Old Password" value={oldPass}
								onChange={(e)=> setOldPass(e.target.value)} 
								className="text-center rounded-lg bg-[#FFCB30] p-2 w-100 h-12 text-white"
								style={{fontFamily: "Georgia,serif",opacity:0.7}}/>
							<input type="password" placeholder="Enter New Password" value={newPass}
								onChange={(e)=> setNewPass(e.target.value)} 
								className="text-center rounded-lg bg-[#FFCB30] p-2 w-100 h-12 text-white"
								style={{fontFamily: "Georgia,serif",opacity:0.7}}/>
							</div>
							<div className="flex justify-end">
								<button type="button" onClick={handleUpdatePassword} className="text-center rounded-xl
									text-[#6E3000] bg-[#FFCB30] px-6 py-2 w-22"
									style={{ fontFamily: "Georgia,serif", opacity: 0.6}} > Update Password </button>
							</div>
					</div>
				</div>


)}
 { deleteAcc && (
 	<div className= "fixed inset-0 bg-black/40 flex justify-center items-center z-50">
		<div className="relative bg-[#FFF8D6] rounded-3xl shadow-xl w-[600px] h-[80px] p-8 
						flex flex-col gap-5">

		<button className="bg-[#FFF8D6] absolute top-6 right-6 text-gray cursor:pointer" 
							style={{opacity:0.7}}
							onClick= { ()=> setDeleteAcc(false)}> X </button >
		<p className= "text-xl font-semibold text-center" 
			style={{fontFamily: "Georgia,serif",color: colours.pageBg, opacity:0.6}}>
			Are You Sure?
		</p>

		<div className="flex justify-center items-start gap-10">
			<button type="button" onClick={handleDelete} className="text-center rounded-xl bg-red" 
				style={{ color: colours.pageBg, backgroundColor: "#FF0000", opacity: 0.6}}>
				Yes, I'm sure!
			</button>

			<button type="button" onClick={()=> setDeleteAcc(false)} 
				className="text-center rounded-xl text-white bg-red"
			style={{ color: colours.pageBg, opacity:0.6}}>
				Go Back Please!
			</button>
		</div>
	</div>
</div>
	)}

</div>
);

}
export default Profile;