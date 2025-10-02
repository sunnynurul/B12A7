import React, { useState } from 'react';
import { toast } from 'react-toastify'
import statusImg from "../../assets/Ellipse 22.png"


const handleToast=()=>{
        toast("In Progress") 
}

const IssueTaskStatus = ({issue,setInProgressCount,inProgressCount,clickedCards,setClickedCards}) => {
    const [isClicked,setIsClicked]=useState(false)
    return (
         <div key={issue.id} onClick={handleToast}>
                                    <div className="card bg-[white] w-95 shadow-sm rounded-lg" onClick={()=>
                                       {
                                        setIsClicked(true)              
                                        setInProgressCount(inProgressCount+1)
                                        setClickedCards([...clickedCards,issue])
                                        }} >
                                            {isClicked===true?console.log("Clicked"):console.log("Clicked")}
                                        <div className="card-body ml-2 mr-2">
                                         <br></br>
                                            <div className='flex justify-between'>
                                                <span className="card-title"  ><b>{issue.title}</b></span>
                                                {/* <div className='flex justify-between bg-[lightgreen] rounded-xl'><img className="w-[10px] h-[10px] text-center" src={statusImg} alt="" /><span className="w-[100px] h-[30px] text-center"  key={issue.id}>{issue.status}</span></div> */}
                                                <div className='flex bg-[lightgreen] rounded-xl'><img className="w-[15px] h-[15px]" src={statusImg} alt="" /><h2><span className="w-[100px] h-[30px] text-center"  key={issue.id}>{issue.status}</span></h2></div> 
                                                
                                            </div>
                                            <p className='mt-2 mb-3'  >{issue.description}</p>
                                            <div className='flex justify-between mb-2'>
                                                <span>{issue.id}</span>
                                                <span className="text-red-400"  >{issue.priority}</span>
                                                <span  >{issue.customer}</span>
                                                <span  >{issue.createdAt}</span>
                                            </div>
                                        </div>
                                    </div>
                                    
                                </div>
    );
};

export default IssueTaskStatus;