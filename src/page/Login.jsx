import React, { useState } from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useNavigate } from 'react-router-dom';

function Login() {
    const [userInput, setUserInput] = useState({
        email: '',
        password: '',
        name: ''
    })
    const navigate = useNavigate()
    console.log(userInput);

    const handlesubmit = () => {
        localStorage.setItem('user', JSON.stringify(userInput))
        navigate('/home')

    }
    return (
        <> <div className='d-flex justify-content-center ' style={{ margin: '150px' }}>
            <Form className='d-flex flex-column border p-5 bg-light' >
                <Form.Group className="mb-3" >
                    <Form.Label>Name</Form.Label>
                    <Form.Control type="text" value={userInput.name} onChange={(e) => setUserInput({ ...userInput, name: e.target.value })} placeholder="Enter name" />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicEmail">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control type="email" value={userInput.email} onChange={(e) => setUserInput({ ...userInput, email: e.target.value })} placeholder="Enter email" />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicPassword">
                    <Form.Label>Password</Form.Label>
                    <Form.Control value={userInput.password} onChange={(e) => setUserInput({ ...userInput, password: e.target.value })} type="password" placeholder="Password" />
                </Form.Group>
                <Button onClick={handlesubmit} variant="primary" type="submit">
                    Submit
                </Button>
            </Form>
        </div>
        </>
    )
}

export default Login