import api from "../services/api";
import { useState, useEffect, useNavigate } from "react-router-dom";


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
	const [ fileobj, setFileobj ] = useState(null); //input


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
			const res = await api.get(`/project/create/${projName}`);
			setProjectId(res.data.id);
			setCreateProj(false);
			setProjName("");
			setShowProjs(false);
			setProjList([]);
		} catch(err){
			alert(err);
			console.log(err);
		}
	};

	const getFiles = async() => {
		try{
			const res = await api.get(`/file/${projectId}/all_files`);
			setFleList(res.data);
		} catch(err){
			alert(err);
			console.log(err);
		}
	};


	const handlefileUpload = async() =>{
		try{
			const res = await api.get(`file/${projectId}/uploadFile?${fileobj}`);
			setFileId(res.data.id);
			setNewFile(false);
			setFileList([]);
			setFileobj(null);
			setShowFiles(false);
		} catch(err){
			alert(err);
			console.log(err);
		}
	};


	const handleAnalysis = async() =>{
		try{
			const res = await api.get(`analyse/get_score/${projectId}/${fileId}`);
			setAnalysisId(res.data.analysis_id);
			setComplexity(res.data.complexity_score);
			setCocoCategory(res.data.complexity category);
			setMaintainability(res.data.maintainability_score);
			setmaintainCategory(res.data.maintainability category);
			setPenalty(res.data.penalty score for code smells);
			setShowRes(true);
		} catch(err){
			alert(err);
			console.log(err);
		}

	};





	useEffect(()=>{
		getProjs();
		getFiles();
	},[]);



//add animation 
	return(
		<div className="min-h-screen" style={backgroundColor: colours.pageBg}>

			<button type="button" onClick={ ()=> navigate(`/ProjPage/${projectId}/rework`)}
				className="absolute top-1 left-55 font-bold text-md cursor-pointer"
				style={{ color: colours.heading}}>
				{"<"}
			</button>
			<div className="flex flex-col justify-center items-center gap-5">
				<div className="flex justify-center gap-4 ">
					<div className="flex flex-col justify-center items-center gap-2">
						<button type="button" onClick={ setShowProjs(true) } className="
							rounded-xl bg-[#FFDC73] text-white font-bold p-4 text-md"
							style= {{ fontFamily: "Georgia,serif"}}> Choose existing project 
						</button>
						{ showProjs && (
						<select value= {projectId} 
							onChange= { (e) => { setProjectId(e.target.value)}}
							className=" bg-white text-[#FFDC73] rounded-xl p-4
							w-[350px] border-2 border-[#FFDC73] border-b cursor-pointer">
							<option value=""> Select a Project </option>
							{ projList.map((proj)=>(
								<option key={proj.id}
									value={proj.id}> {proj.name} </option>
							))}
						</select>
					) }
					</div>

					)}
					<button type="button" className="
						rounded-xl bg-white text-[#FFDC73] font-bold p-4 text-md"
						style= {{ fontFamily: "Georgia,serif"}}
						onClick= { setCreateProj(true)} > Create new project  
					</button>

					{ projectId && (
						<p className="text-green text-sm" style= {{ fontFamily: "Georgia,serif"}}
							> Project Chosen ! </p>
					)
				    }

				</div>

				<div className="flex flex-col justify-center items-center gap-2">
					<button type="button" onClick={ setShowFiles(true) } className="
							rounded-xl bg-[#FFDC73] text-white font-bold p-4 text-md"
							style= {{ fontFamily: "Georgia,serif"}}> Choose existing file
						</button>
						{ showFiles && (
						<select value= {fileId} 
							onChange= { (e) => { setFileId(e.target.value)}}
							className=" bg-white text-[#FFDC73] rounded-xl p-4
							w-[350px] border-2 border-[#FFDC73] border-b cursor-pointer">
							<option value=""> Select a File </option>
							{ fileList.map((f)=>(
								<option key={f.file_id}
									value={f.file_id}> {f.file_name} </option>
							))}
						</select>
					) }
					</div>

					)}
					<button type="button" className="
						rounded-xl bg-white text-[#FFDC73] font-bold p-4 text-md"
						style= {{ fontFamily: "Georgia,serif"}}
						onClick= { setNewFile(true)} > Upload New File 
					</button>

					{ FileId && (
						<p className="text-green text-sm" style= {{ fontFamily: "Georgia,serif"}} > 
							File Chosen ! </p>
					)
				    }
				</div>

				<button type="button" className="rounded-lg shadow-lg text-lg font-bold w-[50px] h-[20px]" 
					style={{ color: white, backgroundColor: "#FFDC73" , fontFamily: "Georgia,serif"}} 
					onClick={ handleAnalysis}
				> Gain Insights 👁️
				</button>

				<div className="bg-[#FFDC73] rounded-xl shadow-lg p-4 flex flex-col">
					<p className="text-md font-semibold border-b border-[#6E3000]" 
						style= {{ fontFamily: "Georgia,serif",
						color: colours.heading}}>  Analysis ID : {analysisId} </p>
					<p className="text-md font-semibold border-b border-[#6E3000]" 
						style= {{ fontFamily: "Georgia,serif",
						color: colours.heading}}>  Complexity Score : {complexity} </p>
					<p className="text-md font-semibold border-b border-[#6E3000]" 
						style= {{ fontFamily: "Georgia,serif",
						color: colours.heading}}>  Complexity Category : {cocoCategory} </p>
					<p className="text-md font-semibold border-b border-[#6E3000]" 
						style= {{ fontFamily: "Georgia,serif",
						color: colours.heading}}>  Maintainability Score : {maintainability} </p>
					<p className="text-md font-semibold border-b border-[#6E3000]" 
						style= {{ fontFamily: "Georgia,serif",
						color: colours.heading}}>  Maintainability Category : {maintainCategory} </p>
					<p className="text-md font-semibold border-b border-[#6E3000]" 
						style= {{ fontFamily: "Georgia,serif",
						color: colours.heading}}>  Code Smells Penalty Score: {penalty} </p>
				</div>

				<div className="flex justify-center gap-5">
					<button type-"button" className= "rounded-xl bg-white text-[#FFDC73] font-bold p-4 text-md"
						style= {{ fontFamily: "Georgia,serif"}}> See Individual Metrics </button>
					<button type-"button" className= "rounded-xl bg-white text-[#FFDC73] font-bold p-4 text-md"
						style= {{ fontFamily: "Georgia,serif"}}> Seek Improvement </button>
				</div>

	{ createProj && (
		<div className="fixed inset-0 bg-black/40 flex justify-center items-center
			z-50 p-12">
			<div className="w-[300px] h-[200px] rounded-xl flex flex-col
				justify-center items-center gap-3" 
				style={backgroundColor: colours.pageBg}>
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
					style={{ color: colours.heading}} > Upload File </label>
				<input type="file" value= {fileobj} onChange={(e) => { setFileobj(e.target.value)}}
					className="rounded-xl bg-[#FFDC73] text-white p-4"/>
				<button type="button" onClick={ handlefileUpload } 
					className="rounded-xl bg-[#FFDC73] text-white p-4"> Confirm </button>
			</div>
		</div>
	)
	}
</div>


	);
	

}
export default NewAnalysis;