

const SelectedCards = ({issue}) => {
    console.log(issue)
    return (
         <div className="card bg-[white] w-75 shadow-sm rounded-lg" >
                                                <div className="card-body h-[100px]">
                                                 <br></br>
                                                    <div>
                                                        <span className="card-title ml-[20px] text-xl"  >Some Issue</span>
                                                        <br></br>
                                                        <button className='bg-[#02a53b] rounded text-white w-[250px] ml-[20px] mr-[20px] text-xl h-[30px] w-[100px]]'>Complete</button>
                                                    </div>                                                   
                                                </div>
                                            </div>
    );
};

export default SelectedCards;