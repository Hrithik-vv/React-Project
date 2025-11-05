// example login snippet
import React, {useState} from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/');
    } catch(e){ alert('Login failed'); }
  }

  return (
    <form onSubmit={submit} className="max-w-md mx-auto mt-8">
      <h2 className="text-xl mb-4">Login</h2>
      <input className="block w-full mb-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input className="block w-full mb-2" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button className="bg-blue-600 text-white px-3 py-2">Login</button>
    </form>
  );
}
