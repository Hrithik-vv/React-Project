import React, {useEffect, useState} from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../services/api';
import SeatMap from '../components/SeatMap';

export default function Booking(){
  const {showId} = useParams();
  const [show, setShow] = useState(null);
  const [selected, setSelected] = useState([]);
  const navigate = useNavigate();

  useEffect(()=> {
    API.get(`/shows`, { params: { _id: showId } }).then(r=>{
      // the /shows route filters; to get specific show implement server GET /shows/:id if needed.
      // alternatively call GET /shows and find
      const s = r.data.find(x=>x._id === showId);
      if(s) setShow(s);
    }).catch(async ()=>{
      // fallback get show by id (not implemented above), attempt direct fetch:
      const resp = await API.get(`/shows`, { params: { }});
      const s = resp.data.find(x=>x._id === showId);
      setShow(s);
    });
  },[showId]);

  if(!show) return <div>Loading show...</div>;

  const handleSelect = (arr) => setSelected(arr);

  const lockSeats = async () => {
    await API.post(`/shows/${showId}/lock`, { seats: selected });
    // refresh show state after lock
    const resp = await API.get('/shows', { params:{ movieId: show.movie._id }});
    const updated = resp.data.find(x=>x._id === showId);
    setShow(updated);
    alert('Seats locked for 5 minutes. Proceed to payment or confirm booking.');
  }

const confirmBooking = async () => {
  try {
    const amount = selected.length * show.price;
    const order = await API.post('/payment/order', { amount });
    const options = {
      key: 'rzp_test_YourKeyIdHere', // same as .env (test key)
      amount: order.data.amount,
      currency: 'INR',
      name: 'MovieVerse',
      description: 'Movie Ticket Payment',
      order_id: order.data.id,
      handler: async function (response) {
        const verify = await API.post('/payment/verify', {
          ...response,
          showId,
          seats: selected,
        });
        alert('Payment successful! Booking confirmed.');
        navigate('/mybookings');
      },
      prefill: {
        name: JSON.parse(localStorage.getItem('user')).name,
        email: JSON.parse(localStorage.getItem('user')).email,
      },
      theme: { color: '#0B5ED7' },
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
  } catch (e) {
    console.error(e);
    alert('Payment failed to start.');
  }
};

  return (
    <div>
      <h2 className="text-xl">Booking — {show.movie.title}</h2>
      <div className="mt-4">
        <p>{new Date(show.date).toLocaleString()} at {show.theatre.name}</p>
        <p>Price: ₹{show.price}</p>
        <SeatMap seatsMap={show.seats} onSelect={handleSelect} initialSelected={[]} />
        <div className="mt-4">
          <button disabled={selected.length===0} onClick={lockSeats} className="mr-2 bg-blue-600 text-white px-3 py-1 rounded">Lock Seats</button>
          <button disabled={selected.length===0} onClick={confirmBooking} className="bg-green-600 text-white px-3 py-1 rounded">Confirm Booking (Pay)</button>
        </div>
      </div>
    </div>
  );
}
