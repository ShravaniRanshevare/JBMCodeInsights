import api from "../services/api";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../css/Analysis.css";


const colours = {
	pageBg: "#FFF8D6",
	heading: "#6E3000",

};


function NewAnalysis(){

	const [ projectId, setProjectId ] = useState(0);
	const [ fileId , setFileId ] = useState(0);

	const [ showProjs, setShowProjs ] = useState(false); //dropdown
	const [ projList, setProjList ] = useState([]); //projects
	const [ createProj, setCreateProj ] = useState(false); //modal
	const [ projName, setProjName ] = useState("");//input
	
	const [ showFiles, setShowFiles ] = useState(false);  //dropdown 
	const [ fileList, setFileList ] = useState([]); //files
	const [ newFile, setNewFile ] = useState(false); //modal
	const [ fileobj, setFileobj ] = useState(undefined); //input


	const [ analysisId, setAnalysisId ] = useState(0);
	const [ complexity, setComplexity ] = useState(0.0);
	const [ cocoCategory, setCocoCategory ] = useState("");
	const [ maintainability, setMaintainability ] = useState(0.0);
	const [ maintainCategory, setmaintainCategory ] = useState("");
	const [ penalty, setPenalty ] = useState(0);
	const [ showRes, setShowRes ] = useState(false);
	
	const navigate = useNavigate();
 

	const getProjs = async() =>{
		try{
			const res = await api.get(`/project/all`);
			setProjList(res.data);
		} catch(err){
			alert(err);
			console.log(err);
		}
	};

	const createProject = async() =>{
		try{
			const res = await api.post(`/project/create/${projName}`);
			setProjectId(res.data.id);
			setFileid(0);
			setCreateProj(false);
			setProjName("");
			await getProjs();
		} catch(err){
			alert("Unable to create project");
			console.log(err);
		}
	};

	const getFiles = async() => {
		try{
			const res = await api.get(`/file/${projectId}/all_files`);
			setFileList(res.data);
		} catch(err){
			alert(err);
			console.log(err);
		}
	};


	const handlefileUpload = async() =>{
		if (!projectId || !fileobj) {
        alert("Select a project and file first.");
        return;
    	}
		try{
			const formData = new FormData();
			formData.append("file", fileobj);

			const res = await api.post(`file/${projectId}/uploadFile?`,
				formData);

			setFileId(res.data.id);
			setNewFile(false);
			setFileobj(null);
			await getFiles();
		} catch(err){
			alert("file upload failed");
			console.log(err.response?.data ?? err);
		}
	};


	const handleAnalysis = async() =>{
		try{
			const res = await api.get(`analyse/get_score/${projectId}/${fileId}`);
			setAnalysisId(res.data.analysis_id);
			setComplexity(res.data.complexity_score);
			setCocoCategory(res.data.complexity_category);
			setMaintainability(res.data.maintainability_score);
			setmaintainCategory(res.data.maintainability_category);
			setPenalty(res.data.penalty_score_for_code_smells);
			setShowRes(true);
		} catch(err){
			alert(err);
			console.log(err);
		}

	};





useEffect(()=>{
		getProjs();
	},[]);

useEffect(()=>{
	if (!projectId){
		setFileList([]);
		return;
	}

	getFiles();
},[projectId]);



//add animation 
	return(
		<div className="min-h-screen" style={{backgroundColor: colours.pageBg}}>
			<div className="glass glass1"> 🔍 </div>
			<div className="glass glass2"> 🔍 </div>
			<div className="glass glass3"> 🔍 </div>
			<div className="glass glass4"> 🔍 </div>
			<div className="glass glass5"> 🔍 </div>
			<div className="glass glass6"> 🔍 </div>

			<button type="button" onClick={ ()=> navigate(-1)}
				className="absolute top-1 left-55 font-bold text-md cursor-pointer"
				style={{ color: colours.heading}}>
				{"<"}
			</button>
			<div className="flex flex-col justify-center items-center gap-10">
				<h1 className="text-center font-bold text-2xl mb-10 p-4 " style={{
				fontFamily: "Georgia,serif", color: colours.heading, opacity:0.8}}>
				Gain Insights On Your Code
				</h1>
				<div className="flex">
					{/* be inside a div */}
				<div className=" flex flex-col justify-center items-center gap-10">
				<div className="flex justify-center gap-4 ">
						<div className="flex flex-col gap-2">
							<button type="button" onClick={ ()=> {setShowProjs(true)} } className="
								rounded-xl bg-[#FFDC73] font-bold p-4 text-md w-[210px]"
								style= {{ fontFamily: "Georgia,serif", color: colours.heading
									, opacity:0.8}}> Choose existing project 
							</button>
							
							<select value= {projectId} 
								onChange= { (e) => { 
									setProjectId(e.target.value);
									setFileId(0);
									setFileList([]);
									setShowRes(false); 
								}}
								className=" bg-white text-[#FFDC73] rounded-xl p-4
								w-[210px] border-2 border-[#FFDC73] border-b cursor-pointer">
								<option value="0"> Select a Project </option>
								{ projList.map((proj)=>(
									<option key={proj.id}
										value={proj.id}> {proj.name} </option>
								))}
							</select>
						
						</div>
						<button type="button" className="
							rounded-full bg-[#FFDC73] font-bold p-4 text-md w-[150px]"
							style= {{ fontFamily: "Georgia,serif", color: colours.heading
							, opacity:0.8}}
							onClick= { ()=> {setCreateProj(true)}} > Create new project  
						</button>
					</div>

					<div className="flex justify-center items-center gap-2">
						<div className="flex flex-col gap-2">
						<button type="button" onClick={ ()=> {setShowFiles(true)}} className="
								rounded-xl bg-[#FFDC73] font-bold p-4 text-md w-[210px]"
								style= {{ fontFamily: "Georgia,serif", color: colours.heading
								, opacity:0.8 }}> Choose existing file
						</button>
							
						<select value= {fileId} 
							onChange= { (e) => { setFileId(e.target.value)}}
							className=" bg-white text-[#FFDC73] rounded-xl p-4
							w-[210px] border-2 border-[#FFDC73] border-b cursor-pointer">
							<option value=""> Select a File </option>
							{ fileList.map((f)=>(
								<option key={f.file_id}
										value={f.file_id}> {f.file_name} </option>
							))}
						</select>
					</div>
						<button type="button" className="
							rounded-full bg-[#FFDC73] font-bold p-4 text-md w-[150px]
							h-[55px]"
							style= {{ fontFamily: "Georgia,serif", color: colours.heading
							, opacity:0.8}}
							onClick= { ()=> {setNewFile(true)}} > Upload New File 
						</button>
						
					</div>
					

					<button type="button" 
						disabled = { !projectId || !fileId }
						className="rounded-full shadow-lg text-lg font-bold w-[200px] h-[50px] p-4 cursor-pointer
						disabled:opacity-0 disabled:cursor-not-allowed" 
						style={{ color: colours.heading, backgroundColor: "#FFDC73" , fontFamily: "Georgia,serif"
						, opacity:0.8}} 
						onClick={ handleAnalysis}
					> Gain Insights 👁️
					</button>
				</div>
				<div>
				{/* keeping this aside */}

				{ showRes && ( 
				<>
				<div className="bg-[#FFDC73] rounded-xl shadow-lg p-8 flex flex-col w-[500px] h-[210px]
					 gap-3" style={{ opacity:0.8}}>
					 
					<p className="text-md font-semibold border-b border-[#6E3000] px-4 py-3" 
						style= {{ fontFamily: "Georgia,serif",
						color: colours.heading}}>  Analysis ID : {analysisId} </p>
					<p className="text-md font-semibold border-b border-[#6E3000] px-4 py-3" 
						style= {{ fontFamily: "Georgia,serif",
						color: colours.heading}}>  Complexity Score : {complexity} </p>
					<p className="text-md font-semibold border-b border-[#6E3000] px-4 py-3" 
						style= {{ fontFamily: "Georgia,serif",
						color: colours.heading}}>  Complexity Category : {cocoCategory} </p>
					<p className="text-md font-semibold border-b border-[#6E3000] px-4 py-3" 
						style= {{ fontFamily: "Georgia,serif",
						color: colours.heading}}>  Maintainability Score : {maintainability} </p>
					<p className="text-md font-semibold border-b border-[#6E3000] px-4 py-4" 
						style= {{ fontFamily: "Georgia,serif",
						color: colours.heading}}>  Maintainability Category : {maintainCategory} </p>
					<p className="text-md font-semibold border-b border-[#6E3000] px-4 py-3" 
						style= {{ fontFamily: "Georgia,serif",
						color: colours.heading}}>  Code Smells Penalty Score: {penalty} </p>
					
				</div>

				<div className="flex justify-center gap-5">
					<button type="button" className= "rounded-xl bg-white text-[#FFDC73] font-bold p-4 text-md
						w-[200px] shadow-lg"
						style= {{ fontFamily: "Georgia,serif"}}> See Individual Metrics </button>
					<button type="button" className= "rounded-xl bg-white text-[#FFDC73] font-bold p-4 text-md
						w-[200px] shadow-lg"
						style= {{ fontFamily: "Georgia,serif"}}> Seek Improvement </button>
				</div>
			</>
				)}
				

	{ createProj && (
		<div className="fixed inset-0 bg-black/40 flex justify-center items-center
			z-50 p-12">
			<div className="w-[300px] h-[200px] rounded-xl flex flex-col
				justify-center items-center gap-3" 
				style={{backgroundColor: colours.pageBg}}>
				<label className="font-semibold text-md text-center"
					style={{ color: colours.heading}} > Enter Project Name </label>
				<input type="text" value= {projName} onChange={(e) => { setProjName(e.target.value)}}
					className="rounded-xl bg-[#FFDC73] text-white p-4" placeholder=
					"Project Name" />
				<button type="button" onClick={ createProject} 
					className="rounded-xl bg-[#FFDC73] text-white p-4"> Create Project </button>
			</div>
		</div>

	)
	}

	{ newFile && (

		<div className="fixed inset-0 bg-black/40 flex justify-center
			items-center z-50 p-12">
			<div className="flex flex-col w-[300px] h-[200px] justify-center
				items-center gap-3">
				<label className="font-semibold text-md text-center"
					style={{ color: colours.heading}} > Upload File - Only Python</label>
				<input type="file" accept = ".py"
					onChange={(e) => { setFileobj(e.target.files[0] ?? null)}}
					className="rounded-xl bg-[#FFDC73] text-white p-4"/>
				<button type="button" onClick={()=> { setNewFile(false)}} 
					className="rounded-xl bg-[#FFDC73] text-white p-4"> Close </button>
				<button type="button" onClick={ handlefileUpload } 
					className="rounded-xl bg-[#FFDC73] text-white p-4"> Confirm </button>
			</div>
		</div>
	)
	}
</div>


				
</div>
</div>
</div>


	);
	

}
export default NewAnalysis;