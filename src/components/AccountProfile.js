import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Card, Form, Button, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const AccountProfile = () => {
  const { user, isLoading, logout } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleUpdate = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    // 💡 In a real app, you'd check for changes and make an API call (e.g., updateUser(name, email))
    await new Promise(resolve => setTimeout(resolve, 800)); // Simulate API delay

    if (name && email) {
        // Mock successful update
        // You would typically call setUser({...user, name, email}) here after a successful API response
        setMessage('Account updated successfully!');
    } else {
        setError('Name and Email cannot be empty.');
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-8">
        <Card>
          <Card.Header><h2>⚙️ Account Settings</h2></Card.Header>
          <Card.Body>
            {message && <Alert variant="success">{message}</Alert>}
            {error && <Alert variant="danger">{error}</Alert>}
            
            <Form onSubmit={handleUpdate}>
              <Form.Group className="mb-3" controlId="profileName">
                <Form.Label>Name</Form.Label>
                <Form.Control 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </Form.Group>
              
              <Form.Group className="mb-3" controlId="profileEmail">
                <Form.Label>Email Address (Cannot be changed)</Form.Label>
                <Form.Control 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled // Often, email requires a more complex verification process to change
                  required
                />
              </Form.Group>

              <Button variant="primary" type="submit" disabled={isLoading} className="me-2">
                {isLoading ? 'Saving...' : 'Update Profile'}
              </Button>
              <Link to="/" className="btn btn-secondary me-2">
                Back to Dashboard
              </Link>
              <Button variant="outline-danger" onClick={logout}>
                Logout
              </Button>
            </Form>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
};

export default AccountProfile;