const Bike = (props) => {
    return React.createElement(
        "div",
        {className: "bike-bg"},
        [
            React.createElement("h1", {}, "Powerfull " + props.cc + " Duke!"),
            React.createElement("p", {}, props.description)
        ]
    )
}

const App = () => {
    return React.createElement(
        "div", 
        {}, 
        [
            React.createElement(Bike, {cc: "200", description: "The 200cc all new duke"}),
            React.createElement(Bike, {cc: "250", description: "The 250cc all new duke"}),
            React.createElement(Bike, {cc: "390", description: "The 390cc all new duke"}),
        ]
    );
}

const container = document.getElementById("root");
const root = ReactDOM.createRoot(container);
root.render(React.createElement(App));