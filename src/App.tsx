import { useState } from 'react';
import { FloatingInput } from './components/FloatingInput';
import { FloatingTextarea } from './components/FloatingTextarea';
import { FloatingSelect } from './components/FloatingSelect';

export function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    bio: '',
    country: '',
    phone: '',
    website: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (field: string) => (value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: Record<string, string> = {};
    
    // Validate name
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    // Validate password
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    
    // Validate bio (if filled)
    if (formData.bio && formData.bio.length > 200) {
      newErrors.bio = 'Bio must not exceed 200 characters';
    }
    
    // Validate country
    if (!formData.country) {
      newErrors.country = 'Please select a country';
    }
    
    // Validate phone (if filled)
    if (formData.phone && !/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }
    
    // Validate website (if filled)
    if (formData.website && !/^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(formData.website)) {
      newErrors.website = 'Please enter a valid URL';
    }
    
    // Validate message
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }
    
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length === 0) {
      alert('Form submitted successfully! (This is a demo)');
      console.log('Form data:', formData);
    }
  };

  const countries = [
    { value: '', label: 'Select a country' },
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'ca', label: 'Canada' },
    { value: 'au', label: 'Australia' },
    { value: 'de', label: 'Germany' },
    { value: 'fr', label: 'France' },
    { value: 'jp', label: 'Japan' },
    { value: 'in', label: 'India' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-zinc-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Form Input Showcase
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Explore floating label animations, focus states, validation feedback,
            character counts, and accessible patterns
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Basic Inputs Section */}
            <section>
              <h2 className="text-2xl font-semibold text-slate-900 mb-6 pb-4 border-b border-slate-200">
                Basic Inputs with Validation
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FloatingInput
                  label="Full Name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange('name')}
                  required
                  minLength={2}
                  maxLength={50}
                  error={errors.name}
                  success={formData.name && !errors.name ? 'Name looks good!' : undefined}
                  showCharCount
                  placeholder="Enter your full name"
                />

                <FloatingInput
                  label="Email Address"
                  type="email"
                  value={formData.email}
                  onChange={handleChange('email')}
                  required
                  error={errors.email}
                  success={formData.email && !errors.email ? 'Email is valid!' : undefined}
                  placeholder="your@email.com"
                />
              </div>

              <div className="mt-6">
                <FloatingInput
                  label="Password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange('password')}
                  required
                  minLength={8}
                  maxLength={50}
                  error={errors.password}
                  success={formData.password && !errors.password ? 'Strong password!' : undefined}
                  showCharCount
                  placeholder="Enter a secure password"
                />
              </div>
            </section>

            {/* Textarea Section */}
            <section>
              <h2 className="text-2xl font-semibold text-slate-900 mb-6 pb-4 border-b border-slate-200">
                Textarea with Character Count
              </h2>
              
              <FloatingTextarea
                label="Bio"
                value={formData.bio}
                onChange={handleChange('bio')}
                maxLength={200}
                rows={4}
                error={errors.bio}
                success={formData.bio && !errors.bio ? 'Bio looks great!' : undefined}
                showCharCount
                placeholder="Tell us about yourself..."
              />
            </section>

            {/* Select Dropdown Section */}
            <section>
              <h2 className="text-2xl font-semibold text-slate-900 mb-6 pb-4 border-b border-slate-200">
                Select Dropdown
              </h2>
              
              <FloatingSelect
                label="Country"
                value={formData.country}
                onChange={handleChange('country')}
                options={countries}
                required
                error={errors.country}
                success={formData.country && !errors.country ? 'Country selected!' : undefined}
              />
            </section>

            {/* Advanced Inputs Section */}
            <section>
              <h2 className="text-2xl font-semibold text-slate-900 mb-6 pb-4 border-b border-slate-200">
                Advanced Input Types
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FloatingInput
                  label="Phone Number"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange('phone')}
                  pattern="[0-9]{10}"
                  error={errors.phone}
                  success={formData.phone && !errors.phone ? 'Valid phone number!' : undefined}
                  placeholder="1234567890"
                />

                <FloatingInput
                  label="Website"
                  type="url"
                  value={formData.website}
                  onChange={handleChange('website')}
                  error={errors.website}
                  success={formData.website && !errors.website ? 'Valid URL!' : undefined}
                  placeholder="https://example.com"
                />
              </div>
            </section>

            {/* Message Section */}
            <section>
              <h2 className="text-2xl font-semibold text-slate-900 mb-6 pb-4 border-b border-slate-200">
                Required Textarea
              </h2>
              
              <FloatingTextarea
                label="Message"
                value={formData.message}
                onChange={handleChange('message')}
                required
                minLength={10}
                maxLength={500}
                rows={5}
                error={errors.message}
                success={formData.message && !errors.message ? 'Message is valid!' : undefined}
                showCharCount
                placeholder="Enter your message..."
              />
            </section>

            {/* Submit Button */}
            <div className="flex justify-center pt-6">
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-8 py-3 text-white font-semibold shadow-lg shadow-violet-200 hover:from-violet-700 hover:to-indigo-700 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-violet-200 transition-all duration-200 transform hover:-translate-y-0.5"
              >
                Submit Form
              </button>
            </div>
          </form>
        </div>

        {/* Features Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-lg shadow-slate-200/50">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Floating Labels</h3>
            <p className="text-sm text-slate-600">Smooth animations that float labels when focused or filled</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg shadow-slate-200/50">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Validation</h3>
            <p className="text-sm text-slate-600">Real-time feedback with success and error states</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg shadow-slate-200/50">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Character Count</h3>
            <p className="text-sm text-slate-600">Live character counting with visual feedback</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg shadow-slate-200/50">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Accessible</h3>
            <p className="text-sm text-slate-600">ARIA attributes and keyboard navigation support</p>
          </div>
        </div>

        {/* Accessibility Notes */}
        <div className="mt-16 bg-slate-50 rounded-xl p-8 border border-slate-200">
          <h2 className="text-2xl font-semibold text-slate-900 mb-6">Accessibility Features</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-3">ARIA Attributes</h3>
              <ul className="space-y-2 text-slate-600">
                <li className="flex items-start">
                  <span className="text-violet-600 mr-2">•</span>
                  <span><strong>aria-required:</strong> Indicates required fields</span>
                </li>
                <li className="flex items-start">
                  <span className="text-violet-600 mr-2">•</span>
                  <span><strong>aria-invalid:</strong> Marks invalid inputs</span>
                </li>
                <li className="flex items-start">
                  <span className="text-violet-600 mr-2">•</span>
                  <span><strong>aria-describedby:</strong> Links to error/success messages</span>
                </li>
                <li className="flex items-start">
                  <span className="text-violet-600 mr-2">•</span>
                  <span><strong>role="alert":</strong> Announces errors to screen readers</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-3">Keyboard Support</h3>
              <ul className="space-y-2 text-slate-600">
                <li className="flex items-start">
                  <span className="text-violet-600 mr-2">•</span>
                  <span><strong>Tab Navigation:</strong> Logical focus order</span>
                </li>
                <li className="flex items-start">
                  <span className="text-violet-600 mr-2">•</span>
                  <span><strong>Focus Indicators:</strong> Clear visual focus states</span>
                </li>
                <li className="flex items-start">
                  <span className="text-violet-600 mr-2">•</span>
                  <span><strong>Form Submission:</strong> Enter key support</span>
                </li>
                <li className="flex items-start">
                  <span className="text-violet-600 mr-2">•</span>
                  <span><strong>Escape Key:</strong> Clear selections when appropriate</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 p-4 bg-white rounded-lg border border-slate-200">
            <p className="text-sm text-slate-600">
              <strong>Tip:</strong> All form controls include proper label associations, semantic HTML,
              and meet WCAG 2.1 AA accessibility standards. The floating labels provide persistent
              context without sacrificing usability.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
