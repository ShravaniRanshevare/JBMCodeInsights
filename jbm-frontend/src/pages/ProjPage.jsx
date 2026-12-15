import api from "../services/api";
import {useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
//import RefactoredCodeModal from "../components/RefactoredCodeModal";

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

	const [deleteFile,setDeleteFile] = useState("");
	const [ showRef, setShowRef ] = useState(false);

	const [analysesByFile,setAnalysesByFile] = useState({});
	const [selectedAnalysis, setSelectedAnalysis] = useState(null);


	const [code,setCode] = useState("");
	const [coco,setCoco] = useState(0.0);
	const [maintain,setMaintain] = useState(0.0);
	const [generated,setGenerated] = useState(Date);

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
					groupedAnalyses[file.file_id] = analysisResults[index].data;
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

	const getRefCode = async(id)=>{
		try{
			const code_model = await api.get(`/refactor/${projectId}/${id}/all_ref`);
			setCode(code_model.data.refactored_code);
			setCoco(code_model.data.complexity_after);
			setMaintain(code_model.data.maintainability_after);
			setGenerated(code_model.data.generated_at);
			setShowRef(true);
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
	<button type="button" className="absolute top-1 left-55 font-bold text-md cursor-pointer" 
		onClick= {()=> navigate("/prevprojs")}
		style = {{ fontFamily: "Georgia,serif", color: colours.heading, opacity: 0.8}}>
		{ "<" }
	</button>
	<h1 className="text-lg font-bold text-center p-2" style={{ color: colours.heading, 
		fontFamily: "Georgia, Times New Roman, serif", fontStyle: "Italic"}}>
		{proj?.name}
	</h1>
	<div className="flex flex-col justify-center items-center gap-3">

	{ files.map((f)=> (
		<div key={f.file_id} className="rounded-2xl p-8 shadow-md w-[800px]">
			<h3 className="text-sm font-semibold mb-6" style={{ color: "#6E3000", 
			fontFamily: "Georgia,serif"}}>
			{f.file_name}
			</h3>

			<div className="flex gap-1">
				<div className="p-4 rounded-xl bg-[#FFDC73] flex-1 
					gap-3 w-[750px] h-[160px] 
					overflow-y-auto space-y-4 " style={{ opacity: 0.8}}>

					{ (analysesByFile[f.file_id] ?? []).map((analysis) =>(

						<div key={analysis.id} className="flex flex-col ">
							<h4 className="text-[#6E3000] text-sm font-bold mb-4"
								style={{fontFamily: "Georgia,serif"}}>
								Analysis {analysis.id} .
							</h4>

								<p className="text-[#6E3000] "
									style={{fontFamily: "Georgia,serif"}}> 
									Complexity Score: {analysis.complexity_score} </p>
							
								<p className="text-[#6E3000] "
									style={{fontFamily: "Georgia,serif"}}> 
									Maintainability Score: {analysis.maintainability_score}</p>
							
								<p className="text-[#6E3000]"
									style={{fontFamily: "Georgia,serif"}}> Retries: {analysis.retries}</p>
							
								<button type="button" onClick = { ()=> 
									getRefCode(analysis.id)
									
								}
									className="text-[#6E3000] underline mt-4 cursor-pointer" 
									style={{fontFamily: "Georgia,serif"}}> 
								View Refactored Code 
								</button>
						</div>
						
						))}
				</div>
			<div className = "rounded-xl flex flex-col justify-center gap-3" style= {{ backgroundColor: "#FFDC73",
				opacity: 0.8}}>
				<button type="button" 
					className= "rounded-full text-white p-2" style={{backgroundColor:
						"#6E3000", fontFamily: "Georgia,serif", opacity: 0.8}}>
					New Analysis
				</button>

				<button type="button" onClick = {()=>{ setDeleteFile(f.file_id)}} 
					className= "rounded-full text-white p-2" style={{backgroundColor:
						"#FF0000", fontFamily: "Georgia,serif",opacity: 0.7}}>
					Delete File
				</button>
			</div>
		</div>

	</div>

		))}

	</div>

	{ /* refactored code modal */}
	{ showRef && (

		<div className="fixed inset-0 bg-black/40 flex justify-center
			items-center z-50 p-4">
			<div className=" relative bg-[#FFF8D6] rounded-xl shadow-lg flex flex-col 
				justify-center items-center
				p-8 w-[600px] h-[450px] p-10 gap-3">
				<button type="button" onClick={()=> setShowRef(false)} className="absolute top-0 right-6
					text-xl text-[#6E3000] font-semibold
					cursor-pointer">
					X
				</button>

				<h2 className="text-xl text-center font-bold mb-6 text-[#6E3000]" 
					style= {{fontFamily: "Georgia,serif"}}>
                    Refactored Code :
                </h2>
                <p className="text-sm text-center font-bold mb-6 text-[#6E3000]"
                style= {{fontFamily: "Georgia,serif"}}> Generated at {generated} </p>

                <pre className=" flex flex-col justify-center items-center
                	w-[500px] h-[300px] bg-[#FFDC73] rounded-xl p-6 overflow-y-auto
                	min-h-0 text-sm text-black text-center text-[#6E3000]" 
                			style = {{ opacity:0.7, fontFamily: "JetBrains Mono"}} >
                		<code>{code || "No refactorisations available"}</code>
                </pre>

                <div className = "flex gap-4 items-center justify-center p-10">
                	<div className="rounded-xl shadow-lg font-semibold text-sm 
                		bg-[#FFDC73] w-[270px] h-[50px] 
                		text-[#6E3000] p-2" style= {{fontFamily: "Georgia,serif",
                			opacity:0.9}}>
                		Complexity After Refactorisation : {coco}
                	</div>

                	<div className="rounded-xl shadow-lg 
                		font-semibold text-sm bg-[#FFDC73] w-[260px] h-[50px]
                		text-[#6E3000] p-2"  style= {{fontFamily: "Georgia,serif",
                		opacity:0.9}}>
                		Maintainability After Refactorisation : {maintain}
                	</div>

               </div>
            </div>
        </div>

	)}

	{/* delete file modal */}
	{ deleteFile && (

		<div className="fixed inset-0 bg-black/40 flex justify-center items-center
			z-50 p-4">
			<div className="relative rounded-xl shadow-lg bg-[#FFF8D6] flex 
				flex-col justify-center items-center w-[400px] h-[150px]">
				<button type="button" className="absolute top-0 right-6 text-sm text-#6E3000
					cursor-pointer"
					onClick={()=>setDeleteFile(null)}>
					X
				</button>
				<h1 className="text-lg text-center font-semibold mb-4"
				style={{color:
						colours.heading, fontFamily: "Georgia,serif"}}>
					Sure you want to delete file?
				</h1>

				<div className="flex gap-4">
					<button type="button" onClick = {()=>{ setDeleteFile(null)}} 
					className= "rounded-full text-white p-2 w-[100px]" style={{backgroundColor:
						colours.heading, fontFamily: "Georgia,serif"}}>
					Go Back
					</button>
					<button type="button" onClick = {handleFileDelete} 
					className= "rounded-full text-white p-2 w-[100px]" style={{backgroundColor:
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