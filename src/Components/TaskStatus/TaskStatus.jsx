import React from 'react';
import SelectedCards from '../SelectedCards/SelectedCards';
import Issues from '../Issues/Issues';

const TaskStatus = ({ issue,clickedCards,setClickedCards }) => {


    // const issueData = use(issuePromise)

    return (
        <div onClick={()=>
                                       {
                                       
                                        setClickedCards([...clickedCards,issue])
                                        }} >
            <br></br>
            <h2 className='ml-[5px] text-left text-2xl'><b>Task Status</b></h2>
            <br></br>
            <p>Select a ticket to add to Task Status</p>
            <br></br>
            {Array.isArray(clickedCards) && clickedCards.map(issue => (
  <SelectedCards key={issue.id} issue={issue} />
))}


            <br></br>
            <h2><b>Resolved Task</b></h2>
            <br></br>
            <p>No resolved tasks yet.</p>
        </div>
    );
};

export default TaskStatus;