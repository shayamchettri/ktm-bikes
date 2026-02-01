interface BikeProps {
    cc: string;
    description: string;
}

const Bike = (props: BikeProps) => {
    return (
        <div className="bike-bg">
            <h1>Powerfull {props.cc} duke</h1>
            <p>{props.description}</p>
        </div>
    )
}

export default Bike;