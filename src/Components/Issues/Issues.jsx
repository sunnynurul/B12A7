import React, { use } from 'react';
import Container from "../Container/Container"
import IssueTaskStatus from '../IssueTaskStatus/IssueTaskStatus';
import TaskStatus from '../TaskStatus/TaskStatus';



const Issues = ({ issuePromise,setInProgressCount,inProgressCount,clickedCards,setClickedCards}) => {
    const issueData = use(issuePromise)             
   

    // const handleClick=()=>{
    //     console.log("card clicked")
    // }


    return (
        
        <div className=' bg-[lightgray]'>
            <Container>
            <div className='flex justify-between'>
            <div>
                <br></br>
                <h2 className='ml-[50px] text-2xl'><b>Customer Tickets</b></h2>
                <br></br>
                
                <div className='ml-[50px] mt-[20px] grid grid-cols-2 gap-x-[45px] gap-y-[25px]'>
                    {
                        issueData.map(issue =><IssueTaskStatus key={issue.id} clickedCards={clickedCards} setClickedCards={setClickedCards} inProgressCount={inProgressCount} setInProgressCount={setInProgressCount} issue={issue}></IssueTaskStatus>)
                    }
                </div>

            </div>
            <TaskStatus></TaskStatus>
            </div>
            </Container>
            <br></br>
        </div>
        
    );
};

export default Issues;