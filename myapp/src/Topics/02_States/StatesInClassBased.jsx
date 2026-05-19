import { Component } from "react";

class StatesInClassBased extends Component{

    constructor(){
        super()
        this.state={text:"im from cunstructor"}
    }
    btnHndle=()=>{
        this.setState({text:"HIII Sir"})
    }
    render (){
        return(
            <div>
                <h1>
                    FROM STATES IN class based Componant
                </h1>
                <h2>{this.state.text}</h2>
                <button onClick={this.btnHndle}> Update</button>
            </div>
        )
    }
}
export default StatesInClassBased