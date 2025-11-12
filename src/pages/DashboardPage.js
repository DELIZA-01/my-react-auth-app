import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Button, Alert, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const DashboardPage = () => {
  const { user, logout } = useAuth();

  return (
    <Card className="text-center">
      <Card.Header><h1>Welcome, {user?.name || 'User'}!</h1></Card.Header>
      <Card.Body>
        <Alert variant="success">
          You are successfully logged in. Your email is: <strong>{user?.email}</strong>
        </Alert>
        
        <div className="d-grid gap-2 col-md-8 mx-auto">
            <Link to="/profile" className="btn btn-info btn-lg">
                View & Edit Account Profile
            </Link>
            <Button variant="danger" size="lg" onClick={logout}>
                Logout
            </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default DashboardPage;