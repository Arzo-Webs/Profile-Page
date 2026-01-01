import ProfileInfo from "./components/profileInfo"
import Links from "./components/links"
import Skills from "./components/skills"
import Cards from "./components/ContactInfo";
import "./App.css";

export default function App(){
    return(
        <div >
      <ProfileInfo/>
<div className="cardContainer">
     <Cards>
      <h2>About Me</h2>
      <p>I’m Arzo Sharifi, a passionate learner exploring the world of web development.
         I love learning new technologies, building small projects, and improving step by step. 
      </p>
     </Cards>
     <Cards>
      <h2>Skills</h2>
      <Skills/>
      </Cards>
      <Cards>
        <h2>Feel free to reach out!</h2>
        <Links/>
      </Cards>
</div>
       </div>
       

    )
}