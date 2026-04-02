import React from "react";
import {useLocation} from "react-router-dom";

function VideoPlayer(){

const {state} = useLocation();

return(

<div>

<h2>{state.title}</h2>

<video controls width="800">
<source src={state.video_url}/>
</video>

</div>

);

}

export default VideoPlayer;