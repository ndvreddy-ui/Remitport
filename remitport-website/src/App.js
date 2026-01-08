import React, { useState } from 'react';
import { Send, DollarSign, Shield, Zap, TrendingUp, Globe, Menu, X, ArrowRight, CheckCircle, Star } from 'lucide-react';

export default function RemitportWebsite() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [amount, setAmount] = useState('1000');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('INR');
  const [providers, setProviders] = useState([]);
  const [showComparison, setShowComparison] = useState(false);

  const handleCompare = () => {
    // Simulate API call
    setProviders([
      { id: 1, name: 'Wise', rate: 83.45, fee: 5.99, total: 83367.55, time: '1-2 days', rating: 4.8 },
      { id: 2, name: 'Remitly', rate: 83.20, fee: 3.99, total: 83196.01, time: 'Instant', rating: 4.7 },
      { id: 3, name: 'Western Union', rate: 82.90, fee: 10.00, total: 82890.00, time: '1 day', rating: 4.5 },
      { id: 4, name: 'MoneyGram', rate: 83.10, fee: 8.50, total: 83091.50, time: '2-3 days', rating: 4.4 }
    ]);
    setShowComparison(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="fixed w-full bg-black/30 backdrop-blur-lg z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 via-blue-400 to-pink-500 flex items-center justify-center">
                <span className="text-white font-bold text-xl">R</span>
              </div>
              <span className="text-white text-xl font-bold">REMITPORT</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <a href="#features" className="text-gray-300 hover:text-white transition">Features</a>
              <a href="#how-it-works" className="text-gray-300 hover:text-white transition">How It Works</a>
              <a href="#pricing" className="text-gray-300 hover:text-white transition">Pricing</a>
              <a href="#contact" className="text-gray-300 hover:text-white transition">Contact</a>
            </div>

            <div className="hidden md:flex space-x-4">
              <button className="text-white hover:text-gray-300 transition">Sign In</button>
              <button className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-2 rounded-lg hover:opacity-90 transition">
                Get Started
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-white">
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-black/90 backdrop-blur-lg">
            <div className="px-4 py-6 space-y-4">
              <a href="#features" className="block text-gray-300 hover:text-white">Features</a>
              <a href="#how-it-works" className="block text-gray-300 hover:text-white">How It Works</a>
              <a href="#pricing" className="block text-gray-300 hover:text-white">Pricing</a>
              <a href="#contact" className="block text-gray-300 hover:text-white">Contact</a>
              <button className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-2 rounded-lg mt-4">
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                Send Money Abroad,
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"> Smarter</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                Compare real-time rates from top providers. Save money on every transfer with complete transparency. No hidden fees.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-lg hover:opacity-90 transition flex items-center justify-center gap-2 text-lg font-semibold">
                  Start Comparing <ArrowRight size={20} />
                </button>
                <button className="border-2 border-white/30 text-white px-8 py-4 rounded-lg hover:bg-white/10 transition">
                  Learn More
                </button>
              </div>
            </div>

            {/* Comparison Card */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-6">Compare Rates Now</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="text-gray-300 text-sm mb-2 block">You Send</label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="flex-1 bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-400"
                      placeholder="1000"
                    />
                    <select
                      value={fromCurrency}
                      onChange={(e) => setFromCurrency(e.target.value)}
                      className="bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-400"
                    >
                      <option value="USD">USD</option>
                      <option value="EUR">EUR</option>
                      <option value="GBP">GBP</option>
                      <option value="AED">AED</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-gray-300 text-sm mb-2 block">Recipient Gets</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={amount * 83.45}
                      readOnly
                      className="flex-1 bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none"
                    />
                    <select
                      value={toCurrency}
                      onChange={(e) => setToCurrency(e.target.value)}
                      className="bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-400"
                    >
                      <option value="INR">INR</option>
                      <option value="PHP">PHP</option>
                      <option value="MXN">MXN</option>
                      <option value="PKR">PKR</option>
                    </select>
                  </div>
                </div>

                <button
                  onClick={handleCompare}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-4 rounded-lg hover:opacity-90 transition font-semibold text-lg"
                >
                  Compare Providers
                </button>
              </div>

              {showComparison && (
                <div className="mt-6 space-y-3">
                  <h4 className="text-white font-semibold mb-3">Best Options:</h4>
                  {providers.slice(0, 2).map((provider) => (
                    <div key={provider.id} className="bg-white/5 rounded-lg p-4 border border-white/10 hover:border-purple-400 transition cursor-pointer">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="text-white font-semibold">{provider.name}</p>
                          <p className="text-gray-400 text-sm">{provider.time}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star size={14} className="text-yellow-400 fill-yellow-400" />
                          <span className="text-white text-sm">{provider.rating}</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-end">
                        <div>
                          <p className="text-gray-400 text-xs">Fee: ${provider.fee}</p>
                          <p className="text-gray-400 text-xs">Rate: {provider.rate}</p>
                        </div>
                        <p className="text-green-400 font-bold text-lg">₹{provider.total.toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Why Choose Remitport?</h2>
            <p className="text-xl text-gray-300">The transparent way to send money internationally</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <DollarSign className="w-8 h-8" />,
                title: 'Best Rates Guaranteed',
                description: 'Compare live rates from 20+ providers to ensure you always get the best deal'
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: 'Bank-Level Security',
                description: 'Your data is encrypted and protected with industry-leading security standards'
              },
              {
                icon: <Zap className="w-8 h-8" />,
                title: 'Lightning Fast',
                description: 'Send money in minutes with instant transfer options from top providers'
              },
              {
                icon: <TrendingUp className="w-8 h-8" />,
                title: 'Rate Alerts',
                description: 'Get notified when exchange rates improve so you never miss a good opportunity'
              },
              {
                icon: <Globe className="w-8 h-8" />,
                title: 'Global Coverage',
                description: 'Send to 150+ countries with support for multiple currencies and payment methods'
              },
              {
                icon: <CheckCircle className="w-8 h-8" />,
                title: 'No Hidden Fees',
                description: 'Complete transparency on all costs - what you see is what you pay'
              }
            ].map((feature, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:border-purple-400 transition">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 w-16 h-16 rounded-xl flex items-center justify-center mb-4 text-white">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">How It Works</h2>
            <p className="text-xl text-gray-300">Send money in three simple steps</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Compare', desc: 'Enter amount and currencies to see real-time quotes from all providers' },
              { step: '02', title: 'Choose', desc: 'Select the best option based on rate, speed, and reviews' },
              { step: '03', title: 'Send', desc: 'Complete your transfer securely and track it in real-time' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-gradient-to-r from-pink-500 to-purple-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-gray-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Start Saving?</h2>
          <p className="text-xl text-white/90 mb-8">Join thousands who trust Remitport for their international transfers</p>
          <button className="bg-white text-purple-600 px-12 py-4 rounded-lg hover:bg-gray-100 transition text-lg font-semibold">
            Get Started Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/40 border-t border-white/10 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 via-blue-400 to-pink-500 flex items-center justify-center">
                  <span className="text-white font-bold text-xl">R</span>
                </div>
                <span className="text-white text-xl font-bold">REMITPORT</span>
              </div>
              <p className="text-gray-400">The transparent remittance marketplace</p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <div className="space-y-2">
                <a href="#" className="block text-gray-400 hover:text-white transition">Features</a>
                <a href="#" className="block text-gray-400 hover:text-white transition">Pricing</a>
                <a href="#" className="block text-gray-400 hover:text-white transition">Security</a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <div className="space-y-2">
                <a href="#" className="block text-gray-400 hover:text-white transition">About</a>
                <a href="#" className="block text-gray-400 hover:text-white transition">Careers</a>
                <a href="#" className="block text-gray-400 hover:text-white transition">Contact</a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <div className="space-y-2">
                <a href="#" className="block text-gray-400 hover:text-white transition">Privacy</a>
                <a href="#" className="block text-gray-400 hover:text-white transition">Terms</a>
                <a href="#" className="block text-gray-400 hover:text-white transition">Compliance</a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center text-gray-400">
            <p>&copy; 2026 Remitport. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
