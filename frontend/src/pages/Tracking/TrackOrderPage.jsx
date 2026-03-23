import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import './styles/TrackOrderPage.css';

export default function TrackOrderPage() {
  const { id } = useParams();
  const [tracking, setTracking] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/orders/${id}/tracking`)
      .then(res => setTracking(res.data))
      .catch(err => console.log(err));
  }, [id]);

  if (!tracking) return <p>Carregando rastreamento...</p>;

  return (
    <section className="track-order">
      <h2 className="h2-track">Rastreamento do Pedido</h2>
      <p>ID do Pedido: {tracking.id}</p>
      <p>Status: {tracking.status}</p>
      <p>Previsão de entrega: {new Date(tracking.estimatedDelivery).toLocaleDateString("pt-BR")}</p>
    </section>
  );
}
