import api from "../services.api";
import {useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import RefactoredCodeModal from "../components/RefactoredCodeModal";

const colours = {
	pageBg: "#FFF8D6",
	heading: "#6E3000",

};

function ProjPage(){
	const navigate = useNavigate();
	const { projectId } = useParams();

	const [proj, setProj] = useState(null);
	const [files,setFiles] = useState([]);
	const [deleteFile,setDeleteFile] = useState(0);
	const [analysesByFile,setAnalysesByFile] = useState({});
	const [selectedAnalysis, setSelectedAnalysis] = useState(null);
	// a function that would return analysis per file and proj id

	const getProj = async() =>{
		try{
			const res = await api.get(`/project/${projectId}`);
			setProj(res.data);
		}catch(err){
			alert(err);
			console.log(err);
		}
	}

	const getFiles= async()=>{
		try{
			const res = await api.get(`/file/${projectId}/all_files`);
			setFiles(res.data);
		}catch(err){
			alert(err);
			console.log(err);
		}
	};


	const getAnalysis = async(file_id) =>{
		try{
			const res = await api.get(`/${projectId}/${file_id}/get-all-analysis`);
			setAnalysisByFile(prev => ({
				...prev,
				[file_id]:res.data
			}));
		} catch(err){
			alert(err);
			console.log(err);
		}
		
	};

	const handleFileDelete = async()=>{
		try{
			await api.delete(`file/${projectId}/${deleteFile}/delete`);
			setFiles(prev =>
                prev.filter(file => file.id !== deleteFile)
            );
			setDeleteFile(null);
		} catch(err){
			alert(err);
			console.log(err);
		}
	};

	const getRefCode = async()=>{
		try{
			const res = await api.get(`/refactor/${selectedAnalysis.id}/all_ref`);
			return res.data;
		}catch(err){
			alert(err);
			console.log(err);
		}
	}


useEffect(()=>{
	getProj();
	getFiles();
},[projectId]);


useEffect(()=>{
	files.forEach(file=> {
		getAnalysis(file.id);
	});
},[files]);



return (


<div className= "min-h-screen" style = {{ backgroundColor: colours.pageBg}}>
	<h1 className="text-lg font-bold absolute top-6 right-6" style={{ color: colours.heading, 
		fontFamily: "Georgia, Times New Roman, serif", fontStyle: "Italic",
		opacity: 0.8}}>
		{proj.name}
	</h1>
	<div className="flex flex-col justify-center items-center p-12">

	{ files.map((f )=> (
		<div key={f.id} className="bg-#FFDC73 rounded-2xl p-6 mb-8 shadow-md">
			<h3 className="text-sm font-semibold" style={{ color: colours.heading, 
			fontFamily: "Georgia,serif"}}>
			{f.name}
			</h3>

			<div className="flex gap-8">
				<div className=" bg-gray-300 flex-1 min-w-0 max-h-[350px] 
					overflow-y-auto space-y-4 p-4">

					{ (analysesByFile[f.id] ?? []).map((analysis) =>(

						<div key={analysis.id} className="flex flex-col">
							<h4 className="text-black text-sm font-bold mb-4"
								style={{fontFamily: "Georgia,serif"}}>
								Analysis {analysis.id} .
							</h4>

								<p style={{fontFamily: "Georgia,serif"}}> Complexity Score: {analysis.complexity_score} </p>
							
								<p style={{fontFamily: "Georgia,serif"}}> 
									Maintainability Score: {analysis.maintainability_score}</p>
							
								<p style={{fontFamily: "Georgia,serif"}}> Retries: {analysis.retries}</p>
							
								<button type="button" onClick = { ()=> setSelectedAnalysis(analysis) }
									className="text-black underline mt-4
									cursor-pointer" style={{fontFamily: "Georgia,serif"}}> 
								> View Refactored Code 
								</button>
						</div>
						
						))}
				</div>
			<div className = "flex flex-col justify-center gap-3">
				<button type="button" onClick = { navigate(`/analysis/${projectId}/${f.id}`)} 
					className= "rounded-full text-white p-2" style={{backgroundColor:
						colours.heading, fontFamily: "Georgia,serif"}}>
					New Analysis
				</button>

				<button type="button" onClick = {()=>{ setDeleteFile(f.id)}} 
					className= "rounded-full text-white p-2" style={{backgroundColor:
						"#FF0000", fontFamily: "Georgia,serif"}}>
					Delete File
				</button>
			</div>
		</div>

	</div>

		))}

	</div>

	{ /* refactored code modal */}
	{ selectedAnalysis && (

		<RefactoredCodeModal code_model = { getRefCode }
			onClose={()=> setSelectedAnalysis(null)}
			/>
	)}

	{/* delete file modal */}
	{ deleteFile && (

		<div className="fixed inset bg-black/40 flex justify-center items-center
			z-50 p-4">
			<div className="relative rounded-xl shadow-lg bg-[#FFF8D6] flex 
				flex-col justify-center items-center">
				<button type="button" className="absolute top-6 right-6 text-lg text-#6E3000"
					onClick={()=>setDeleteFile(null)}>
					X
				</button>
				<h2 className="text-lg font-semibold mb-4"
				style={{backgroundColor:
						colours.heading, fontFamily: "Georgia,serif"}}
					> Sure you want to delete file?
				</h2>

				<div className="flex gap-4">
					<button type="button" onClick = {()=>{ setDeleteFile(null)}} 
					className= "rounded-full text-white p-2" style={{backgroundColor:
						colours.heading, fontFamily: "Georgia,serif"}}>
					Go Back
					</button>
					<button type="button" onClick = {handleFileDelete} 
					className= "rounded-full text-white p-2" style={{backgroundColor:
						"#FF0000", fontFamily: "Georgia,serif"}}>
					Delete File
					</button>
				</div>
			</div>
		</div>
		)}§
</div>




);



}
export default ProjPage;