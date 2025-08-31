import React, { useState, useMemo } from 'react';
import { InputField } from './components/InputField';
import { DataTable, Column } from './components/DataTable';

interface UserData {
  id: number;
  name: string;
  email: string;
  password: string;
  role: string;
  phone: string;
}

interface FormData {
  name: string;
  email: string;
  password: string;
  role: string;
  phone: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  role?: string;
  phone?: string;
}

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [users, setUsers] = useState<UserData[]>([]);
  const [selectedUsers, setSelectedUsers] = useState<UserData[]>([]);
  const [loading, setLoading] = useState(false);
  const [nextId, setNextId] = useState(1);

  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    password: '',
    role: '',
    phone: ''
  });
  
  const [errors, setErrors] = useState<FormErrors>({});

  const columns: Column<UserData>[] = [
    { key: 'id', title: 'ID', dataIndex: 'id', sortable: true },
    { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
    { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
    { key: 'role', title: 'Role', dataIndex: 'role', sortable: true },
    { key: 'phone', title: 'Phone', dataIndex: 'phone', sortable: false },
  ];

  const sortedUsers = useMemo(() => {
    return [...users].sort((a, b) => a.name.localeCompare(b.name));
  }, [users]);

  const isFormComplete = Object.values(formData).every(value => value.trim() !== '');

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (typeof formData.name !== 'string') {
      newErrors.name = 'Name must be a string';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (typeof formData.password !== 'string') {
      newErrors.password = 'Password must be a string';
    }

    if (!formData.role.trim()) {
      newErrors.role = 'Role is required';
    } else if (typeof formData.role !== 'string') {
      newErrors.role = 'Role must be a string';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required';
    } else if (typeof formData.phone !== 'string') {
      newErrors.phone = 'Phone must be a string';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const newUser: UserData = {
        id: nextId,
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password.trim(),
        role: formData.role.trim(),
        phone: formData.phone.trim(),
      };

      setUsers(prev => [...prev, newUser]);
      setNextId(prev => prev + 1);
      
      setFormData({
        name: '',
        email: '',
        password: '',
        role: '',
        phone: ''
      });
      setErrors({});
      setLoading(false);
    }, 1500);
  };

  const clearForm = () => {
    setFormData({
      name: '',
      email: '',
      password: '',
      role: '',
      phone: ''
    });
    setErrors({});
  };

  const handleInputChange = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }));
    
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined
      }));
    }
  };

  const handleRowSelect = (selected: UserData[]) => {
    setSelectedUsers(selected);
  };

  const backgroundClass = theme === 'dark' 
    ? 'bg-gray-900 text-white' 
    : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 text-gray-900';

  return (
    <div className={`min-h-screen transition-all duration-300 ${backgroundClass}`}>
      <div className="container mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            React Components Assignment
          </h1>
          <button
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
              theme === 'dark' 
                ? 'bg-yellow-500 text-gray-900 hover:bg-yellow-400' 
                : 'bg-gray-800 text-white hover:bg-gray-700'
            }`}
          >
            {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className={`p-8 rounded-xl shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <h2 className="text-2xl font-semibold mb-6 text-center">InputField Component</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <InputField
                label="Name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleInputChange('name')}
                invalid={!!errors.name}
                errorMessage={errors.name}
                helperText="Large size input with clear button"
                clearable
                size="lg"
                theme={theme}
              />

              <InputField
                label="Email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleInputChange('email')}
                invalid={!!errors.email}
                errorMessage={errors.email}
                helperText="Medium size input (default)"
                clearable
                size="md"
                theme={theme}
              />

              <InputField
                label="Password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleInputChange('password')}
                invalid={!!errors.password}
                errorMessage={errors.password}
                helperText="Small size input with password toggle"
                passwordToggle
                size="sm"
                theme={theme}
              />

              <InputField
                label="Role"
                placeholder="Enter your job role"
                value={formData.role}
                onChange={handleInputChange('role')}
                invalid={!!errors.role}
                errorMessage={errors.role}
                helperText="Shows invalid state when empty"
                clearable
                theme={theme}
              />

              <InputField
                label="Phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleInputChange('phone')}
                invalid={!!errors.phone}
                errorMessage={errors.phone}
                helperText={formData.name && formData.email && formData.password && formData.role ? "Now you can enter phone" : "Fill other fields first to enable"}
                disabled={!(formData.name && formData.email && formData.password && formData.role)}
                clearable
                theme={theme}
              />

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  disabled={loading || !isFormComplete}
                  className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors"
                >
                  {loading ? 'Adding User...' : 'Add User'}
                </button>
                <button
                  type="button"
                  onClick={clearForm}
                  className="px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 font-medium transition-colors"
                >
                  Clear All
                </button>
              </div>

              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
                <p className="text-sm font-medium">Form Status:</p>
                <p className={`text-sm ${isFormComplete ? 'text-green-600' : 'text-red-600'}`}>
                  {isFormComplete ? '✅ All fields completed - Ready to submit!' : '❌ Please fill all fields to enable submission'}
                </p>
              </div>
            </form>
          </div>

          <div className={`p-8 rounded-xl shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold">DataTable Component</h2>
              <div className="text-sm text-gray-500">
                Total: {users.length} users (sorted by name)
              </div>
            </div>

            <DataTable
              data={sortedUsers}
              columns={columns}
              selectable
              loading={loading}
              onRowSelect={handleRowSelect}
            />

            {selectedUsers.length > 0 && (
              <div className="mt-6">
                <div className={`p-4 rounded-lg border-2 border-blue-500 ${theme === 'dark' ? 'bg-blue-900/20' : 'bg-blue-50'}`}>
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-bold text-blue-600">📋 Selected Users</h4>
                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {selectedUsers.length} selected
                    </span>
                  </div>
                  
                  <div className="space-y-2">
                    {selectedUsers.map((user, index) => (
                      <div key={user.id} className={`p-3 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-white'} border`}>
                        <div className="flex justify-between items-center">
                          <div>
                            <span className="font-semibold text-blue-600">#{index + 1}</span>
                            <span className="ml-2 font-medium">{user.name}</span>
                            <span className="ml-2 text-gray-500">({user.role})</span>
                          </div>
                          <div className="text-sm text-gray-500">
                            ID: {user.id} | {user.email}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="mt-6">
              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
                <h4 className="font-semibold mb-2">🎯 Features Demonstrated:</h4>
                <ul className="text-sm space-y-1">
                  <li>✅ <strong>Column Sorting:</strong> Data sorted by Name (A-Z)</li>
                  <li>✅ <strong>Row Selection:</strong> Detailed selection display below</li>
                  <li>✅ <strong>Clear Button:</strong> X button to clear input</li>
                  <li>✅ <strong>Password Toggle:</strong> Eye icon to show/hide</li>
                  <li>✅ <strong>Input Sizes:</strong> Small, Medium, Large</li>
                  <li>✅ <strong>States:</strong> Invalid & Disabled</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
