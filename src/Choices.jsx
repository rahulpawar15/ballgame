import "./Choices.css";
function Choices(props)
{
    function action(event)
    {
        let choice_number = parseInt(props.number);
        if (choice_number === 1)
        {
            for(let i=0;i<4;i++)
            {
                console.log("input = ",props.input);
                props.boxdata[i].setBox((val)=>val*2);
                console.log(props.boxdata[i].box);
            }
        }
        else if(choice_number === 2)
        {
            let sum = 0;
            for(let i = 0;i<4;i++)
            {
                if(i<=2)
                {
                    sum+=props.boxdata[i].box;
                    props.boxdata[i].setBox(0);
                }
                else
                {
                    props.boxdata[i].setBox((val)=>val+sum);
                }
            }
        }
        else
        {
            for(let i=1;i<4;i+=2)
            {
                props.boxdata[i].setBox((val)=>
                    parseInt(val)+parseInt(props.boxdata[i-1].box)
                );
                props.boxdata[i-1].setBox(0);
            }
        }
    }
    return (
        <div id="choice"> 
            <button onClick = {action}>Choice {props.number}</button>
        </div>
    );
}
export default Choices;