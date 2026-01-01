import profilePic from "../assets/profileImage.jpg";
export default function ProfileInfo(){
    return(
        <section className="ProfileCard" >
            <div className="profile">
          <img className="img" src={profilePic} alt="Arzo" />
<div>
       <h1>Arzo Sharifi</h1>
       <p>@Arzo Sharifi</p>
        <button className="Button-A">Edit Profile</button>
        <button>Sign Out</button>
       </div>
        </div>
        
         </section>
    )
}