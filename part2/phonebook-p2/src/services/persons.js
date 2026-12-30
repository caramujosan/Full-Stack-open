import axios from 'axios';
const baseUrl = 'http://localhost:3001/persons'


const getAll = () => {
    const request = axios.get(baseUrl)
    return request.then(response => response.data)
}

const addPersonToServer = newNPerson => {
    const request = axios.post(baseUrl, newNPerson)
    return request
        .then(response => response.data)
        .catch(error => console.log(error));
}


export default { getAll, addPersonToServer }