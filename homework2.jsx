import React from "react";

class ColorChanger extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            color: "white"
        };
    }

    onColorChange = (event) => {
        this.setState({
            color: event.target.value
        });
    };

    render() {
        return (
            <div
                style={{
                    backgroundColor: this.state.color,
                    padding: "20px"
                }}
            >
                <h2>{this.props.title}</h2>

                <select value={this.state.color} onChange={this.onColorChange}>
                    <option value="white">White</option>
                    <option value="lightblue">Light Blue</option>
                    <option value="lightgreen">Light Green</option>
                    <option value="pink">Pink</option>
                    <option value="yellow">Yellow</option>
                </select>

                <p>Selected color: {this.state.color}</p>
            </div>
        );
    }
}

function App() {
    return (
        <div>
            <ColorChanger title="Choose a color" />
        </div>
    );
}

export default App;