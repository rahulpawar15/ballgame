import {useState} from 'react';
import Box from './Box.jsx';
import Choices from "./Choices.jsx";
function App()
{
  let [input,setInput] = useState("");
  let [b1,setBox1Count] = useState(0);
  let [b2,setBox2Count] = useState(0);
  let [b3,setBox3Count] = useState(0);
  let [b4,setBox4Count] = useState(0);
  let boxdata = [ {box : b1, setBox : setBox1Count,count : "1"},
    {box : b2 , setBox : setBox2Count,count : "2"},
  {box:b3,setBox:setBox3Count , count : "3"},
{box:b4,setBox:setBox4Count,count : "4"}];
  const box_components = [];
  const buttons = [];
  for(let i=0;i<4;i++)
  {
    let box = <Box key={i} boxdata={boxdata[i].box} boxCount={i+1}></Box>;
    box_components.push(box);
  }
  function getInput(event)
  {
      let val = event.target.value;
      setInput(val);
      setBox1Count(val);
      setBox2Count(val*2);
      setBox3Count(val*4);
      setBox4Count(val*8);
  }
  for(let i=0;i<3;i++)
  {
    let choice  = <Choices key={i} boxdata={boxdata} number={i+1} input = {input}></Choices>
    buttons.push(choice);

  }
  let boxes  = Array.from({length : 4});
  return (
    <div>
      <label name="boxes">No Of Balls : </label>
      <input type="text" onChange={getInput} value={input} name="boxes"></input>
      {box_components}
      <div>
        {buttons}
      </div>
    </div>
  );
}
export default App;
