import api from "../services/api";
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

	const [loading, setLoading ] = useState(true);
	const [error, setError] = useState("");

	const [proj, setProj] = useState(null);
	const [files,setFiles] = useState([]);

	const [deleteFile,setDeleteFile] = useState(0);

	const [analysesByFile,setAnalysesByFile] = useState({});
	const [selectedAnalysis, setSelectedAnalysis] = useState(null);
	// a function that would return analysis per file and proj id

	useEffect ( () => {
		let cancelled = false;
		const loadProject = async() => {
			try{
				setLoading(true);
				setError("");

				const [projRes, fileRes] = await Promise.all([
					api.get(`/project/${projectId}`),
					api.get(`/file/${projectId}/all_files`)
				]);

				const projectFiles = fileRes.data;

				const analysisResults = await Promise.all(
					projectFiles.map((file)=>
						api.get(`/analyse/${projectId}/${file.file_id}/get-all-analysis`)
				)
			);

				const groupedAnalyses = {};
				projectFiles.forEach((file, index) => {
					groupedAnalyses[file.id] = analysisResults[index].data;
				});

				if ( !cancelled) {
					setProj(projRes.data);
					setFiles(projectFiles);
					setAnalysesByFile(groupedAnalyses);
				}
		} catch(err){
			console.error(err);
			if (!cancelled) {
				setError("Unable to load project information.");
			}
		} finally {
			if (!cancelled){
				setLoading(false);
			}
		}
	};
	loadProject();
	return () => {
		cancelled = true;
	};
	}, [projectId]);


	const handleFileDelete = async()=>{
		try{
			await api.delete(`file/${projectId}/${deleteFile}/delete`);
			setFiles((prev) =>
                prev.filter((file) => file.id !== deleteFile)
            );

            setAnalysesByFile( (prev) =>{
            	const updated = {...prev};
            	delete updated[deleteFile];
            	return updated;
            });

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


if (loading) {
	return (
		<div className= "min-h-screen flex justify-center items-center"
			style= {{ backgroundColor: colours.pageBg}}>

			<p className="text-2xl font-bold" style={{ color: colours.heading, 
				fontFamily: "Georgia,serif"}}>
				Loading Project ...
			</p>
		</div>

	);
}
if (error) {
        return (
            <div
                className="min-h-screen flex justify-center items-center"
                style={{ backgroundColor: colours.pageBg }}
            >
                <p className="text-red-600 font-semibold">
                    {error}
                </p>
            </div>
        );
    }

return (
<div className= "min-h-screen" style = {{ backgroundColor: colours.pageBg}}>
	<h1 className="text-lg font-bold absolute top-6 right-6" style={{ color: colours.heading, 
		fontFamily: "Georgia, Times New Roman, serif", fontStyle: "Italic",
		opacity: 0.8}}>
		{proj?.name}
	</h1>
	<div className="flex flex-col justify-center items-center p-12">

	{ files.map((f)=> (
		<div key={f.file_id} className="bg-#FFDC73 rounded-2xl p-6 mb-8 shadow-md">
			<h3 className="text-sm font-semibold" style={{ color: colours.heading, 
			fontFamily: "Georgia,serif"}}>
			{f.name}
			</h3>

			<div className="flex gap-8">
				<div className=" bg-gray-300 flex-1 min-w-0 max-h-[350px] 
					overflow-y-auto space-y-4 p-4">

					{ (analysesByFile[f.file_id] ?? []).map((analysis) =>(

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
								View Refactored Code 
								</button>
						</div>
						
						))}
				</div>
			<div className = "flex flex-col justify-center gap-3">
				<button type="button" 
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
						colours.heading, fontFamily: "Georgia,serif"}}>
					Sure you want to delete file?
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
		)}
</div>

);



}
export default ProjPage;