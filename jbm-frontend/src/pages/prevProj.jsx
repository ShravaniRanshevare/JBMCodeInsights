import { Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import {useState, useEffect} from "react";


const colours = {
	pageBg: "#FFF8D6",
	heading: "#6E3000",

};
function PrevProj(){
	const [projects,setProjects] = useState([]);
	const [expandedProject, setExpandedProject] = useState(null);
	const navigate = useNavigate();
	const [projFiles, setProjFiles] = useState([]);
	const [deleteProj, setDeleteProj] = useState(false);
	const [editProj, setEditProj] = useState(false);
	const [eproj, setEproj] = useState(null);
	const [newName, setNewName] = useState("");
	const [dproj, setDproj] = useState(null);

	const token = localStorage.getItem("token");

	const getProjects = async()=>{

		try{

			const res = await axios.get(
				"http://127.0.0.1:8000/project/all",
				{
					headers: { Authorization: `Bearer ${token}`},
				}
			);

			setProjects(res.data);
		} catch(err){
			alert(err);
			console.log(err);
		}

	};

	const handleExpand = async(project_id)=>{
		if (expandedProject === project_id){
			setExpandedProject(null);
			return;
		}
		setExpandedProject(project_id);
		try{

			const res = await axios.get(
				`http://127.0.0.1:8000/file/${project_id}/all_files`,
				{
					headers: { Authorization: `Bearer ${token}`},
				}
			);

			setProjFiles(res.data);
		} catch(err){
			alert(err);
			console.log(err);
		}

	};

	const handleEditProj = async()=>{
		try{

			const res = await axios.get(
				`http://127.0.0.1:8000/project/update/${eproj.id}/${newName}`,
				{
					headers: { Authorization: `Bearer ${token}`},
				}
			);
			setEditProj(false);
			setEproj(null);
		} catch(err){
			alert(err);
			console.log(err);
		}

	};

	const handleDeleteProj = async()=>{
		try{

			const res = await axios.get(
				`http://127.0.0.1:8000/project/${dproj.id}/delete`,
				{
					headers: { Authorization: `Bearer ${token}`},
				}
			);
			setDeleteProj(false);
			setDproj(null);
		} catch(err){
			alert(err);
			console.log(err);
		}

	};


useEffect(()=>{
	getProjects();
}, []);



return (
<div className="min-h-screen flex flex-col justify-center items-center gap-10"
	style={{ backgroundColor: colours.pageBg}}>

	<h1 className="text-center text-xl font-bold" style={{fontFamily: "Georgia,serif",
		color: colours.heading, opacity: 0.6}}>
		Previous Projects : 
	</h1>
		{
			projects.map((project=> (
				<div key= {project.id} className="w-[900px] h-[230px] rounded-xl border border-[#6E3000] py-4 mb-6" 
					style={{ backgroundColor: "#FFDC73" , opacity:0.8}}>
					<div className="flex justify-center align-center items-center cursor-pointer
									p-4 gap-5"
									onClick= { ()=> handleExpand(project.id)}
						>
						<span> 
							{
								expandedProject === project.id?"▼" : "▶"
							}
						</span>
						<h3 className="text-center" style={{fontFamily: "Georgia,serif",opacity:0.9, color: colours.heading}}>
							{project.id} : {project.name}  created on : {project.created_at}
						</h3>
					</div>

					{

						expandedProject === project.id &&(
							<div className= "ml-6 mt-4">
								{

									projFiles.map((file=>(
										<p key= {file.file_id} className="text-center" 
											style={{fontFamily: "Georgia,serif",opacity:0.6, color: colours.heading}}>
											{file.file_name}
										</p>
									)))

								}
							</div>

						)

					}
					<div className="flex flex-col justify-center items-center gap-3">
						<button className="rounded-full w-25 h-12 text-white px-6 py-4 font-semibold bg-[#FF913D]
							cursor-pointer"
							style = {{ fontFamily: "Georgia,serif"}}>
							Revisit Project 
						</button>
						<button className="rounded-full w-25 h-12 text-white px-6 py-4 font-semibold
							cursor-pointer"
							style={{ fontFamily: "Georgia,serif",backgroundColor: "#6E3000",opacity:0.8}} 
							onClick={()=> {setEditProj(true);setEproj(project)}}>
							Edit Project 
						</button>
						<button className="rounded-full w-25 h-12 text-white px-6 py-4 font-semibold
							cursor-pointer"
							style={{ fontFamily: "Georgia,serif",backgroundColor: "#FF0000"}} 
							onClick={()=> {setDeleteProj(true);setDproj(project)}}>
							Delete Project 
						</button>
					</div>

				</div>

			)))
		}
		{
			editProj &&(
				<div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
					<div className= "relative w-90 h-65 rounded-xl flex flex-col items-center gap-5"  //add relative for X to work
						style={{fontFamily: "Georgia,serif",backgroundColor: colours.pageBg}}>
						<button className="absolute top-0 right-2 text-gray cursor-pointer" 
								style={{opacity:0.7}}
								onClick= { ()=> setEditProj(false)}> X </button >

							<h4 className="mt-10 text-center font-bold text-xl" 
								style={{fontFamily: "Georgia,serif",color: colours.heading}}>
								Change Project Name :
							</h4>
						<input type="text" placeholder={eproj.name} value= {newName}
							onChange={()=> setNewName(e.target.value)} className="bg-[#FFDC73] w-50 h-18
							rounded-xl px-6 py-4 text-center text-black" style={{fontFamily: "Georgia,serif"}}/>
						<button type="button" className="rounded-full w-40 h-15 text-white px-6 py-4 font-semibold
							cursor-pointer"
							style={{ fontFamily: "Georgia,serif",backgroundColor: "#6E3000"}} 
							onClick= {handleEditProj} >
							Edit Project Name
						</button>
					</div>
				</div>
			)
		}
		{
			deleteProj &&(
				<div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
					<div className= "w-85 h-65 rounded-xl flex flex-col items-center gap-5" 
						style={{fontFamily: "Georgia,serif",backgroundColor: colours.pageBg}}>
						<h4 className="text-center font-bold text-xl" 
							style={{fontFamily: "Georgia,serif",color: colours.heading}}>
							Sure you want to Delete?
						</h4>
						<button type="button" 
							onClick={()=> setDeleteProj(false)} 
							className="rounded-full w-40 h-15 text-white px-6 py-4 font-semibold cursor-pointer"
							style={{ fontFamily: "Georgia,serif",backgroundColor: "#6E3000"}} >
							Go Back
						</button>
						<button type="button" className="rounded-full w-40 h-15 text-white px-6 py-4 font-semibold
							cursor-pointer"
							style={{ fontFamily: "Georgia,serif",backgroundColor: "#FF0000"}} 
							onClick= {handleDeleteProj} >
							Delete Project
						</button>
					</div>
				</div>
			)
		}
		
</div>

);
}
export default PrevProj;