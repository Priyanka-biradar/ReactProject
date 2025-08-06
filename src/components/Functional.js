import '../App.css';

function Functional(props) {
    return (
        <div className="user-card">
            <h2>{props.id}</h2>
            <h3>{props.uname}</h3>
            <p><strong>Email:</strong> {props.email}</p>
            <p><strong>Phone:</strong> {props.mob}</p>
            <p><strong>Location:</strong> {props.city}</p>
        </div>
    );
}

export default Functional;
