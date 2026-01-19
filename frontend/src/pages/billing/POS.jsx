import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Search, Plus, Minus, Trash2, Printer } from 'lucide-react';

const POS = () => {
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [customers, setCustomers] = useState([]);
    const [selectedCustomer, setSelectedCustomer] = useState('');

    useEffect(() => {
        fetchProducts();
        fetchCustomers();
    }, []);

    const fetchProducts = async () => {
        try {
            const { data } = await api.get('/products');
            setProducts(data);
        } catch (error) { console.error(error); }
    };

    const fetchCustomers = async () => {
        try {
            const { data } = await api.get('/customers');
            setCustomers(data);
        } catch (error) { console.error(error); }
    };

    const addToCart = (product) => {
        const existing = cart.find(item => item._id === product._id);
        if (existing) {
            if (existing.quantity >= product.stock) return alert('Out of stock!');
            setCart(cart.map(item => item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item));
        } else {
            if (product.stock <= 0) return alert('Out of stock!');
            setCart([...cart, { ...product, quantity: 1 }]);
        }
    };

    const updateQuantity = (id, delta) => {
        setCart(cart.map(item => {
            if (item._id === id) {
                const newQty = item.quantity + delta;
                if (newQty < 1) return item;
                // Check stock limit ??? (Should verify against original product stock)
                return { ...item, quantity: newQty };
            }
            return item;
        }));
    };

    const removeFromCart = (id) => {
        setCart(cart.filter(item => item._id !== id));
    };

    const calculateTotal = () => {
        return cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    };

    const handleCheckout = async () => {
        if (cart.length === 0) return;
        if (!window.confirm('Process this order?')) return;

        const payload = {
            customerId: selectedCustomer || null,
            items: cart.map(item => ({
                product: item._id,
                quantity: item.quantity
            })),
            paymentMethod: 'Cash' // Default for now
        };

        try {
            await api.post('/billing', payload);
            alert('Order Success!');
            setCart([]);
            setSelectedCustomer('');
            fetchProducts(); // Refresh stock
        } catch (error) {
            alert('Order Failed: ' + (error.response?.data?.message || 'Unknown error'));
        }
    };

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="flex h-[calc(100vh-theme(spacing.32))] gap-6">
            {/* Left Interface - Products */}
            <div className="flex-1 flex flex-col bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
                {/* Search Header */}
                <div className="p-4 border-b border-gray-700 bg-gray-800">
                    <div className="relative">
                        <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                        <input
                            type="text"
                            className="w-full pl-10 pr-4 py-2.5 bg-gray-700 border border-gray-600 rounded-lg text-white"
                            placeholder="Search products by name..."
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                        />
                    </div>
                    {/* Chips for Categories could go here */}
                </div>

                {/* Product Grid */}
                <div className="flex-1 overflow-y-auto p-4">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {filteredProducts.map(product => (
                            <div
                                key={product._id}
                                onClick={() => addToCart(product)}
                                className="bg-gray-700 p-4 rounded-lg cursor-pointer hover:bg-gray-600 transition-colors border border-gray-600 flex flex-col justify-between h-32"
                            >
                                <h3 className="font-semibold text-white line-clamp-2">{product.name}</h3>
                                <div className="flex justify-between items-end">
                                    <span className="text-green-400 font-bold">₹{product.price}</span>
                                    <span className="text-xs text-gray-400">{product.stock} left</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Interface - Cart */}
            <div className="w-96 bg-gray-800 rounded-xl border border-gray-700 flex flex-col">
                <div className="p-4 border-b border-gray-700">
                    <h2 className="text-xl font-bold text-white mb-4">Current Order</h2>
                    <select
                        className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white"
                        value={selectedCustomer}
                        onChange={e => setSelectedCustomer(e.target.value)}
                    >
                        <option value="">Walk-in Customer</option>
                        {customers.map(c => (
                            <option key={c._id} value={c._id}>{c.name}</option>
                        ))}
                    </select>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {cart.map(item => (
                        <div key={item._id} className="flex justify-between items-center bg-gray-700/50 p-3 rounded-lg">
                            <div className="flex-1">
                                <h4 className="text-sm font-medium text-white line-clamp-1">{item.name}</h4>
                                <span className="text-xs text-gray-400">₹{item.price} x {item.quantity}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <button onClick={() => updateQuantity(item._id, -1)} className="p-1 hover:bg-gray-600 rounded"><Minus size={14} /></button>
                                <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                                <button onClick={() => updateQuantity(item._id, 1)} className="p-1 hover:bg-gray-600 rounded"><Plus size={14} /></button>
                                <button onClick={() => removeFromCart(item._id)} className="text-red-400 p-1 hover:bg-gray-600 rounded ml-1"><Trash2 size={14} /></button>
                            </div>
                        </div>
                    ))}
                    {cart.length === 0 && (
                        <div className="flex flex-col items-center justify-center h-full text-gray-500">
                            <ShoppingBag size={48} className="mb-2 opacity-20" />
                            <p>Cart is empty</p>
                        </div>
                    )}
                </div>

                <div className="p-4 bg-gray-750 border-t border-gray-700">
                    <div className="flex justify-between text-lg font-bold text-white mb-4">
                        <span>Total</span>
                        <span>₹{calculateTotal()}</span>
                    </div>
                    <button
                        onClick={handleCheckout}
                        disabled={cart.length === 0}
                        className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                        <span>Checkout</span>
                        <Printer size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

// Lucide icon helper
import { ShoppingBag } from 'lucide-react';

export default POS;
