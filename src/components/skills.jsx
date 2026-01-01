export default function Skills(){
    const mySkills=["Html", "CSS", "BootStrap", "JavaScript", "React (Currently Learning)" ]
    return(
        <div>
            <ul>
            {mySkills.map(Skills=><li key={mySkills} >{Skills}</li>)}
            </ul>
        </div>
    )
}