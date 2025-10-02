
import Container from "../Container/Container";


const Banner = ({inProgressCount}) => {
    return (
        <div className="bg-[lightgray]">
            <br></br>
            <br></br>
            <Container>
            <div className="flex justify-between bg-[lightgray]">
            
             {/* <img className="bg-[#632ee3]" src={bannerImg1} alt="" />
             <img className="bg-[green]" src={bannerImg2} alt="" /> */}
             
             <div className="bg-[#632ee3] w-[580px] h-[300px] ml-[50px] rounded-2xl">
                <br></br>
                <br></br>
                <br></br>
                <br></br>
                 <h2 className="text-white text-2xl text-center">In-Progress</h2>
                 <h2 className="text-white text-6xl text-center"><span>{inProgressCount}</span></h2>
             </div>
             <div className="bg-[green] w-[580px] h-[300px] mr-[50px] rounded-2xl">
                <br></br>
                <br></br>
                <br></br>
                <br></br>
                <h2 className="text-white text-2xl text-center">Resolved</h2>
                 <h2 className="text-white text-6xl text-center"><span >0</span></h2>
             </div>
            
        </div>
         </Container>
        </div>
    );
};

export default Banner;