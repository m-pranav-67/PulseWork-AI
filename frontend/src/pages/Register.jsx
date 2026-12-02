import React, { useState } from 'react';
import { registerVendor } from '../services/ProjectApi';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';

function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: '', type: '' });
    try {
      const res = await registerVendor(formData);
      setMessage({ text: res.message || 'Vendor registered successfully!', type: 'success' });
      setFormData({ name: '', email: '', password: '' });
      setLoading(false);
    } catch (error) {
      setMessage({
        text: error.response?.data?.message || error.message || 'Registration failed',
        type: 'error',
      });
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Vendor Registration</h2>
        <p className="text-gray-600 text-sm mt-1"> Register a vendor account. Passwords are hashed securely on the backend using bcrypt.</p>
      </div>
      {message.text && (
        <div
          className={`p-3 rounded-lg text-sm font-medium border ${message.type === 'error'? 'bg-red-50 border-red-200 text-red-700': 'bg-emerald-50 border-emerald-200 text-emerald-800'}`}>
          {message.text}
        </div>
      )}

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">Create Vendor Account</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="space-y-1">
              <Label htmlFor="reg-name">Name</Label>
              <Input id="reg-name" name="name" type="text" placeholder="Vendor Name" value={formData.name} onChange={handleChange} required/>
            </div>
            <div className="space-y-1">
              <Label htmlFor="reg-email">Email</Label>
              <Input id="reg-email" name="email" type="email" placeholder="vendor@example.com" value={formData.email} onChange={handleChange} required/>
            </div>
            <div className="space-y-1">
              <Label htmlFor="reg-password">Password</Label>
              <Input id="reg-password" name="password" type="password" placeholder="Enter password" value={formData.password} onChange={handleChange} required/>
            </div>
            <Button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white"> {loading ? 'Registering...' : 'Register'} </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default Register;
