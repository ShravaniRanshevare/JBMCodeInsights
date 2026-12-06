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


useEffect(()=>{
	getProjects();
}, []);



return (
<div className="min-h-screen flex flex-col justify-center items-center gap-10"
	style={{ backgroundColor: colours.pageBg}}>

	<h1 className="text-center text-xl font-bold" style={{ color: colours.heading, opacity: 0.8}}>
		Previous Projects : 
	</h1>
		{
			projects.map((project=> (
				<div key= {project.id} className="border-b border-[#6E3000] py-4" 
					style={{ opacity:0.5}}>
					<div className="flex justify-between items-center cursor-pointer
									p-4 gap-3"
									onClick= { ()=> handleExpand(project.id)}
						>
						<span> 
							{
								expandedProject === project.id?"▼" : "▶"
							}
						</span>
						<h3 className="text-center" style={{opacity:0.6, color: colours.heading}}>
							{project.id} : {project.name}  created on : {project.created_at}
						</h3>
					</div>

					<div className="flex flex-col justify-center items-center gap-3">
						<button className="rounded-full w-25 h-18 text-[#00FF00] px-6 py-4 text-semibold bg-white"
							>
							Revisit Project 
						</button>
						<button className="rounded-full w-25 h-18 text-white px-6 py-4 text-semibold"
							style={{ backgroundColor: "#FF0000"}} onClick={()=> setEditProj(true)}>
							Edit Project 
						</button>
						<button className="rounded-full w-25 h-18 text-white px-6 py-4 text-semibold"
							style={{ backgroundColor: "#FF0000"}} onClick={()=> setDeleteProj(true)}>
							Delete Project 
						</button>
					</div>

					{

						expandedProject === project.id &&(
							<div className= "ml-6 mt-4">
								{

									projFiles.map((file=>(
										<p key= {file.file_id} className="text-center" 
											style={{opacity:0.6, color: colours.heading}}>
											{file.file_name}
										</p>
									)))

								}
							</div>

						)

					}

				</div>

			)))
		}
</div>

);
}
export default PrevProj;