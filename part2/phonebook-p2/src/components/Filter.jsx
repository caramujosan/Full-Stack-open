const Filter = (props) => {
    return (
        <div>
            filter shwon with <input value={props.newFilter} onChange={props.handleFilterName} />
        </div>
    )
}


export default Filter