import { useState } from "react";

function RefactoredCodeModal ( { code_model ,onClose }){
	const [code,setCode] = useState("");
	const [coco,setCoco] = useState(0.0);
	const [maintain,setMaintain] = useState(0.0);
	const [generated,setGenerated] = useState(Date);

	setCode(code_model.refactored_code);
	setCoco(code_model.complexity_after);
	setMaintain(code_model.maintainability_after);
	setGenerated(code_model.generated_at);

	return(

		<div className="fixed inset bg-black/40 flex justify-center
			items-center z-50 p-4">
			<div className=" relative bg-[#FFF8D6] rounded-xl shadow-lg flex flex-col
				p-8 w-full max-w-4xl max-h-[85vh]">
				<button type="button" onClick={onClose} className="absolute top-5 right-6
					text-xl text-black font-semibold">
					X
				</button>

				<h2 className="text-3xl font-bold mb-6 text-black" style= {{fontFamily: "Georgia,serif"}}>
                    Refactored Code : Generated at {generated}
                </h2>

                <pre className="bg-grey-200 rounded-xl p-6 overflow-auto-y
                	flex-1 min-h-0 text-sm text-black" style = {{ opacity:0.7, fontFamily: "JetBrains Mono"}}>
                		<code>{code || "No refactored code available."}</code>
                </pre>

                <div className = "flex gap-4">
                	<div className="rounded-xl shadow-lg 
                		font-semibold text-lg bg-white" style= {{fontFamily: "Georgia,serif"}}>
                		Complexity After Refactorisation : {coco}
                	</div>

                	<div className="rounded-xl shadow-lg 
                		font-semibold text-lg bg-white" style= {{fontFamily: "Georgia,serif"}}>
                		Maintainability After Refactorisation : {maintain}
                	</div>

               </div>
            </div>
        </div>

	);
}
export default RefactoredCodeModal;