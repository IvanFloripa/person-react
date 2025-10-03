import { useState } from 'react'
import Input from '../components/Input.jsx';
import Select from '../components/Select.jsx';
import { listStates } from '../utils/ListStates.jsx';
import { CpfValidator } from '../validations/cpf.jsx';
import axios from 'axios';
// import { useNavigate } from 'react-router-dom';


function Person () {

    // const navigate = useNavigate();

    // New structure of FormData getting all fields
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        dateBirth: '',
        cpf: '',
        city: '',
        state: '',
    });

    // //Log errors in form
    const [formErrors, setFormErrors] = useState({
        name: '',
        age: '',
        dateBirth: '',
        cpf: '', 
        city: '',
        state: '',
    });
    
    function handleChange(e) {
    
        const { name, value } = e.target;
        
        let error = '';

        switch (name) {
            case 'name':
                if (/[^a-zA-Z\s]/.test(value)) {
                    error = 'Name must not contain special characters';
                } else if (value.length > 100) {
                    error = 'Name must be less than 100 characters';
                }
                break;

                case 'age':
                { const ageNum = parseInt(value, 10);
                if (isNaN(ageNum) || ageNum >= 100) {
                    error = 'Age must be a number less than 100';
                }
                break; }

                // case 'dateBirth':
                // if (typeof value !== 'string' || !value) {
                //     error = 'Date is not valid';
                // }
                // break;

                // case 'cpf':
                // if (!CpfValidator.isValid(value)) {
                //     error = 'CPF is not valid';
                // }
                // break;
            default:
            break;
        }

        if(error) {
            setFormErrors((prev) => ({ ...prev, [name]: error }));
        }
       
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
        
    }

    function handleSubmit(e) {
    
        e.preventDefault();
        
        const form = e.target;
        const nameValue = form.name.value;
        const ageValue = form.age.value;
    
        console.log(nameValue);
        console.log(ageValue);
        console.log(formData);

        // Send POST request
        axios.post('http://localhost:3000/person', formData)
            .then(response => {
                console.log('Form submitted successfully:', response.data);
                // navigate('/person-list'); // ✅ redirect to your results page
            })
            .catch(error => {
                console.error('Error submitting form:', formData, error );
                alert('Failed to submit form.');
            });
    }

    return (
        <div className="form-container">
              <form onSubmit={handleSubmit} >
                <div className='row'>
                    <div className='col-6'>
                        <Input 
                            label="Name" 
                            id="field-name"
                            name="name" 
                            value={formData.name} 
                            onChange={handleChange}
                            placeholder="Enter your name"
                            errorMessage={formErrors.name}
                        />
                    </div>
                    <div className='col-6'>
                        <Input 
                            label="age" 
                            name="age" 
                            className="form-control" 
                            type="number" 
                            value={formData.age} 
                            onChange={handleChange}
                            placeholder="Enter your age"
                            errorMessage={formErrors.age}
                        
                        />
                    </div>  
                </div>
                <div className='row'>
                    <div className='col-6'>
                        <Input 
                            label="Date Birth" 
                            name="dateBirth" 
                            className="form-control" 
                            type="text"   
                            value={formData.dateBirth} 
                            onChange={handleChange}
                            placeholder="MM/DD/YYYY" 
                            errorMessage={formErrors.dateBirth}
                        />
                    </div>  
                    <div className='col-6'>
                        <Input 
                            label="CPF" 
                            name="cpf" 
                            className="form-control" 
                            type="text" 
                            value={formData.cpf} 
                            onChange={handleChange}
                            errorMessage={formErrors.cpf}
                        />
                    </div>
                </div>                             
                <div className='row'>
                    <div className='col-6'> 
                        <Input 
                            label="City" 
                            name="city" 
                            className="form-control" 
                            type="text" 
                            value={formData.city} 
                            onChange={handleChange}
                            errorMessage={formErrors.city}
                        />
                    </div>
                    <div className='col-6'> 
                        <Select 
                            label="State" 
                            name="state" 
                            className="form-control" 
                            value={formData.state} 
                            options={listStates}
                            onChange={handleChange}
                            errorMessage={formErrors.state}
                        />
                    </div>
                </div>
                <div className="mt-4">
                  <button type="submit" className="btn btn-primary" value="Submit">Submit</button>
                </div>
              </form>
              <div className="mt-4">
                <p>Name: {formData.name}</p>
                <p>Age: {formData.age}</p>
                <p>Date Birth: {formData.dateBirth}</p>
                <p>Cpf: {formData.cpf}</p>
                <p>City: {formData.city}</p>
                <p>State: {formData.state}</p>
              </div>
        </div>
    )
}

export default Person;