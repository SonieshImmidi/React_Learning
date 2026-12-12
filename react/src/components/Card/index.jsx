import './index.css'
function Card(props){
    const {details}=props //Destructuring of props
    const{name,age,batch}=details
    return(
        <>
        <div className='container'>
        <div className="card">
            <h1>Name:{name}</h1>
            <p>Age:{age}</p>
            <p>Batch:{batch}</p>
        </div>
        </div>
        </>
    )
}
export default Card