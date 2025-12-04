const Singer = ({singer}) => {

    return (
        <div>
            <h2>Name: {singer.name}</h2>
            <p>Age: {singer.age}</p>
        </div>
    );
};

export default Singer;