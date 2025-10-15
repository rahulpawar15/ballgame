import "./Box.css";
function Boxes(props)
{
    return (
        <div>
            <h1>Box No : {props.boxCount}</h1>
            <div id = "box">
                <h1>{props.boxdata}</h1>
            </div>
        </div>
    );
}
export default Boxes;