import React, { Component } from 'react'

export default class LifeCycleInCBC extends Component {
  state = { count: 0 }

  increment = () => {
    this.setState({ count: this.state.count + 1 })
  }
  componantDidMount() {
    console.log("Componant Mounted");
    this.intervalId = setInterval(() => {
      console.log("API called");

    }, 2000)

  }
  componantDidUpdate() {
    console.log("Componant Updated");


  }
  componantWillUnmount() {
    console.log("Componant Unmounted");
    clearInterval(this.intervalId)

  }
  render() {


    console.log("Render")


    return (
      <div>
        <h3>Life cycle cbc</h3>
        <button onClick={this.increment}>increment</button>
      </div>
    )
  }
}
