import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API_BASE = 'http://localhost:5000';

function App() {
  const [activeTab, setActiveTab] = useState('Catalog');
  
  const tabs = {
    'Catalog': ['products', 'categories', 'suppliers'],
    'Admin': ['admins', 'websites'],
    'Customers': ['customers', 'carts'],
    'Sales': ['orders', 'payments', 'tracking', 'order-items', 'cart-items']
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <h1>E-Commerce Management System</h1>
      
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
        {Object.keys(tabs).map(tab => (
          <button 
            key={tab} 
            onClick={() => setActiveTab(tab)}
            style={{ 
              padding: '10px 20px', 
              cursor: 'pointer', 
              backgroundColor: activeTab === tab ? '#007bff' : '#f8f9fa',
              color: activeTab === tab ? 'white' : 'black',
              border: '1px solid #ddd',
              borderRadius: '4px'
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      <div>
        {tabs[activeTab].map(entity => (
          <EntityManager key={entity} entity={entity} />
        ))}
      </div>
    </div>
  );
}

function EntityManager({ entity }) {
  const [data, setData] = useState([]);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);

  const fetchContent = async () => {
    try {
      const res = await axios.get(`${API_BASE}/${entity}`);
      setData(res.data);
      setLoading(false);
    } catch (err) {
      console.error(`Error fetching ${entity}:`, err);
    }
  };

  useEffect(() => {
    fetchContent();
  }, [entity]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE}/${entity}`, formData);
      setFormData({});
      e.target.reset();
      fetchContent();
    } catch (err) {
      alert(`Error adding ${entity}`);
    }
  };

  const getFields = () => {
    if (data.length > 0) return Object.keys(data[0]);
    // Fallback fields if no data exists yet
    const schema = {
      products: ['product_name', 'product_price', 'product_category', 'supplier_id'],
      categories: ['category_name', 'website_id'],
      suppliers: ['supplier_name', 'supplier_address'],
      admins: ['admin_name', 'admin_role'],
      websites: ['website_url', 'contact_no', 'admin_id'],
      customers: ['customer_name', 'customer_address', 'customer_contact'],
      carts: ['customer_id'],
      orders: ['customer_id'],
      payments: ['payment_amount', 'order_id'],
      tracking: ['courier_name', 'order_id'],
      'order-items': ['order_quantity', 'price_at_purchase', 'order_id', 'product_id'],
      'cart-items': ['cart_quantity', 'cart_id', 'product_id']
    };
    return schema[entity] || [];
  };

  const handleDelete = async (idField, idValue) => {
    if (window.confirm('Are you sure?')) {
      try {
        await axios.delete(`${API_BASE}/${entity}/${idValue}`);
        fetchContent();
      } catch (err) {
        alert(`Error deleting ${entity}. Make sure there are no related records.`);
      }
    }
  };

  if (loading) return <div>Loading {entity}...</div>;

  const fields = getFields();
  const idField = fields.find(f => f.endsWith('_id'));

  return (
    <div style={{ marginBottom: '40px', border: '1px solid #eee', padding: '15px', borderRadius: '8px' }}>
      <h2 style={{ textTransform: 'capitalize' }}>{entity.replace('-', ' ')}</h2>
      
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        {fields.filter(f => !f.includes('_id') || entity.includes('items') || ['websites', 'categories', 'products', 'carts', 'orders', 'payments', 'tracking'].includes(entity)).map(field => (
          !field.endsWith('_id') || (field !== `${entity.slice(0, -1)}_id` && field !== `${entity}_id`) ? (
            <input 
              key={field}
              placeholder={field.replace('_', ' ')}
              onChange={e => setFormData({ ...formData, [field]: e.target.value })}
              style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
              required
            />
          ) : null
        ))}
        <button type="submit" style={{ padding: '8px 15px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Add {entity.slice(0, -1)}
        </button>
      </form>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#f2f2f2' }}>
              {fields.map(f => <th key={f} style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>{f}</th>)}
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, idx) => (
              <tr key={idx}>
                {fields.map(f => <td key={f} style={{ padding: '10px', border: '1px solid #ddd' }}>{item[f]}</td>)}
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                  {idField && (
                    <button 
                      onClick={() => handleDelete(idField, item[idField])}
                      style={{ padding: '5px 10px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                    >
                      Delete
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
