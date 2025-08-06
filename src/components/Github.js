
import { useState,useEffect } from "react";

export default function Github({username}){

    const [profile,setProfile]=useState(null);

    useEffect(()=>{
        fetch(`https://api.github.com/users/${username}`)
        .then(res=>res.json())
    .then(data=>setProfile(data));

    },[username]);




if(!profile){return<p>Loading...</p>};

return(
    <div style={{border:"1px solid black",padding:"1rem",margin:"1rem"}}>
    <img src={profile.avatar_url} alt="avatar" width="100"></img>
    <h2>{profile.name}</h2>
    <h3>{profile.bio}</h3>
    <a href={profile.html_url} target="_blank" rel="noreffer">View Github</a>
    
    
    



    </div>
)
}