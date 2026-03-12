

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {

    //form field states

    const [formData,setFormData] = useState({
        name:'',
        email:'',
        password:'',
        confirmPassword: ''
    });

    //ui states

    const [errors,setErrors] = useState({});
    const [isLoading,setIsLoading] = useState(false);
    const [successMessage,setSuccessMessage] = useState('');
    const [apiError,setApiError] = useState('');

    //for navigation after successfull registration
    const navigate = useNavigate();

    //form handlers will go here
    const handleChange = (e)=>{
        const {name,value} = e.target;

        setFormData(prev=> ({
            ...prev,[name]: value
        }));

         // Clear error for this field when user starts typing
  if (errors[name]) {
    setErrors(prev => ({
      ...prev,
      [name]: ''
    }));

    }

    }


    const validateForm =()=>{
        const newErrors = {};

        //name validation
        if(!formData.name.trim()){
            newErrors.name  = 'Name is required'
        }
        else if (formData.name.trim().length<2){
            newErrors.name = 'Name must be atleast 2 characters long'
        }
        else if(formData.name.trim().length>50){

            newErrors.name = 'Name cannot exceed 50 characters'
        }


        //email validation

        if(!formData.email.trim()){
            newErrors.email = 'Email is required'
        }
        else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)){
            newErrors.email = 'Please enter a valid email address'
        }

        //password validation

        if(!formData.password.trim()){
            newErrors.password = 'Password is required';
        }
        else if (formData.password.length<6){
            newErrors.password = 'Password must be atleast 6 characters'
        }

        //confirm validation

        if(!formData.confirmPassword){
            newErrors.confirmPassword = 'Please confirm your password'
        }
        else if (formData.password!==formData.confirmPassword){
            newErrors.confirmPassword = 'Passwords do not match'
        }

        setErrors(newErrors);

        // return true if no errors
        return Object.keys(newErrors).length===0;
    }


    const handleSubmit = async(e)=>{
        e.preventDefault();

        setSuccessMessage('');
        setApiError('');

        if(!validateForm()){
            return;
        }

        setIsLoading(true);

        try{
            //prepare data to send excluding confirmpassword
            const registrationData  = {
                name: formData.name.trim(),
                email: formData.email.trim().toLowerCase(),
                password: formData.password

            };

            //send POST request to backend

            const response = await fetch('http://localhost:5000/api/users/register',{
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(registrationData)

            });

            const data = await response.json();

            if(response.ok){
                //registration successfull
                setSuccessMessage('Account created Successfully! Redirecting to Login...');

                //clear form

                setFormData({
                    name:'',
                    email:'',
                    password:'',
                    confirmPassword:''
                })

                //redirect to login after short delay
                setTimeout(()=>{
                    navigate('/login');
                },2000)
            }
            else{
                //registration failed
                setApiError(data.message || 'Registration failed. Please try again.');
            }
        }
        catch(error){
            console.error('Error during registration:', error);
            setApiError('Unable to connect to the server. Please try again later.');
        }
        finally{
            setIsLoading(false);
        }
    }



  return (
    <div style={containerStyle}>
        <div style={formContainerStyle}>
            <h1 style={titleStyle}>Create Your Account</h1>
            <p style={subtitleStyle}>
                Join FitTracker and start creating today
            </p>


            {/* //success message */}
            {successMessage && (
                <div style={successStyle}>
                    {successMessage}
                </div>
            )}

            {/* api error message */}
            {apiError && (
                <div style={errorMessageStyle}>
                    {apiError}
                </div>
            )}

            {/* Registration form  */}


            <form onSubmit={handleSubmit} style={formStyle}>

                {/* name field */}
                <div style={fieldStyle}>
                    <label htmlFor="name" style={labelStyle}>
                        Name
                    </label>
                    <input type="text" 
                           id="name"
                           name="name"
                           value={formData.name}
                           onChange={handleChange}
                           placeholder='Enter your full name'
                           style={errors.name? inputErrorStyle: inputStyle}
                           disabled={isLoading}
                    />
                    {errors.name && <span style={errorTextStyle}>{errors.name}</span>}
                </div>

                {/* email field */}
                <div style={fieldStyle}>
                    <label htmlFor="email" style={labelStyle}>
                        Email
                    </label>
                    <input type="email" 
                           id="email"
                           name="email"
                           value={formData.email}
                           onChange={handleChange}
                           placeholder='Enter your email'
                           style={errors.email? inputErrorStyle: inputStyle}
                           disabled={isLoading}
                    />
                    {errors.email && <span style={errorTextStyle}>{errors.email}</span>}
                </div>


                {/* password field */}
                <div style={fieldStyle}>
                    <label htmlFor="password" style={labelStyle}>
                        Email
                    </label>
                    <input type="password" 
                           id="password"
                           name="password"
                           value={formData.password}
                           onChange={handleChange}
                           placeholder='Enter your password'
                           style={errors.password? inputErrorStyle: inputStyle}
                           disabled={isLoading}
                    />
                    {errors.password && <span style={errorTextStyle}>{errors.password}</span>}
                </div>


                {/* confirmPassword field */}
                <div style={fieldStyle}>
                    <label htmlFor="confirmPassword" style={labelStyle}>
                        Email
                    </label>
                    <input type="password" 
                           id="confirmPassword"
                           name="confirmPassword"
                           value={formData.confirmPassword}
                           onChange={handleChange}
                           placeholder='Re-enter your password'
                           style={errors.confirmPassword? inputErrorStyle: inputStyle}
                           disabled={isLoading}
                    />
                    {errors.confirmPassword && <span style={errorTextStyle}>{errors.confirmPassword}</span>}
                </div>

                {/* submit button */}

                <button type="submit" style={isLoading? buttonDisabledStyle: buttonStyle} disabled={isLoading}>
                    {isLoading? 'Creating Account...': 'Sign Up'}
                </button>
            </form>

            <p style={linkTextStyle}>
                Already have an account?{' '}
                <Link to="/login" style={linkStyle}>
                    Login
                </Link>
            </p>
        </div>
        
    </div>
  );
};

// Use the same styles as Login page
const containerStyle = {
  minHeight: '80vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '2rem',
  backgroundColor: '#ebebeb',
};

const formContainerStyle = {
  maxWidth: '450px',
  width: '100%',
  padding: '2.5rem',
  backgroundColor: 'white',
  borderRadius: '10px',
  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
};

const titleStyle = {
  textAlign: 'center',
  marginBottom: '0.5rem',
  color: '#333',
  fontSize: '2rem',
};

const subtitleStyle = {
  textAlign: 'center',
  color: '#666',
  marginBottom: '2rem',
  fontSize: '0.95rem',
};

const formStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
};

const fieldStyle = {
  display: 'flex',
  flexDirection: 'column'
};

const labelStyle = {
  marginBottom: '0.5rem',
  fontWeight: '500',
  color: '#333',
  fontSize: '0.9rem',
};

const inputStyle = {
  padding: '0.75rem',
  fontSize: '1rem',
  border: '1px solid #ddd',
  borderRadius: '5px',
  transition: 'border-color 0.3s',
  outline: 'none'
};

const inputErrorStyle = {
  ...inputStyle,
  borderColor: '#dc3545',
};

const errorTextStyle = {
  color: '#dc3545',
  fontSize: '0.85rem',
  marginTop: '0.25rem',
};

const buttonStyle = {
  padding: '0.875rem',
  fontSize: '1rem',
  fontWeight: 'bold',
  color: 'white',
  backgroundColor: '#007bff',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer',
  transition: 'background-color 0.3s',
  marginTop: '0.5rem',
};

const buttonDisabledStyle = {
  ...buttonStyle,
  backgroundColor: '#6c757d',
  cursor: 'not-allowed',
};

const successStyle = {
  padding: '1rem',
  backgroundColor: '#d4edda',
  color: '#155724',
  borderRadius: '5px',
  marginBottom: '1rem',
  border: '1px solid #c3e6cb',
};

const errorMessageStyle = {
  padding: '1rem',
  backgroundColor: '#f8d7da',
  color: '#721c24',
  borderRadius: '5px',
  marginBottom: '1rem',
  border: '1px solid #f5c6cb',
};

const linkTextStyle = {
  textAlign: 'center',
  marginTop: '1.5rem',
  color: '#666',
};

const linkStyle = {
  color: '#007bff',
  textDecoration: 'none',
  fontWeight: '500',
};

export default Register;        