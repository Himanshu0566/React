import React, { useState } from 'react';
import axios from 'axios'
import toast from 'react-hot-toast'

const CreateUser = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    middleName: '',
    lastName: '',
    maritalStatus: '',
    dateOfBirth: '',
    email: '',
    mobileNumber: '',
    streetAddress: '',
    city: '',
    stateProvince: '',
    country: '',
    zipCode: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };
  

  const handleSubmit =async (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    try {
      let res = await axios.post("http://localhost:8001/employee",formData)
    console.log(res);
    setFormData({
       firstName: '',
    middleName: '',
    lastName: '',
    maritalStatus: '',
    dateOfBirth: '',
    email: '',
    mobileNumber: '',
    streetAddress: '',
    city: '',
    stateProvince: '',
    country: '',
    zipCode: ''
    })
    toast.success("Created ")
    
    } catch (error) {
      console.log(error);

      toast.error("Something went wrong")
      
    }

    alert('Employee registered successfully!');
  };

  return (
    <div className="w-full h-full bg-white flex flex-col">
      {/* Heading - Same line as Dashboard */}
      <div className="w-full bg-white p-2">
        <h3 className="font-extrabold text-center">Create Employee</h3>
      </div>

      {/* Form Container */}
      <div className="flex-1 flex items-start justify-center px-8 py-3 bg-gray-50 overflow-auto">
        <div className="p-2 w-2xl mt-3">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name */}
            <div>
              <label className="block text-gray-800 font-semibold mb-3">
                Full Name
              </label>
              <div className="grid grid-cols-3 gap-4">
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  name="middleName"
                  placeholder="Middle Name"
                  value={formData.middleName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Marital Status and Date of Birth */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-800 font-semibold mb-3">
                  Marital Status
                </label>
                <select
                  name="maritalStatus"
                  value={formData.maritalStatus}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value=""></option>
                  <option value="single">Single</option>
                  <option value="married">Married</option>
                  <option value="divorced">Divorced</option>
                  <option value="widowed">Widowed</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-800 font-semibold mb-3">
                  Date of Birth
                </label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Email and Mobile Number */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-800 font-semibold mb-3">
                  E-mail
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="E-mail"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-gray-800 font-semibold mb-3">
                  Mobile Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="mobileNumber"
                  value={formData.mobileNumber}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Home Address */}
            <div>
              <label className="block text-gray-800 font-semibold mb-3">
                Home Address
              </label>
              <div className="space-y-4">
                <input
                  type="text"
                  name="streetAddress"
                  placeholder="Street Address"
                  value={formData.streetAddress}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    name="stateProvince"
                    placeholder="State / Province"
                    value={formData.stateProvince}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="country"
                    placeholder="Country"
                    value={formData.country}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    name="zipCode"
                    placeholder="ZIP Code"
                    value={formData.zipCode}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-4 rounded-md transition duration-200"
            >
              REGISTER ME
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateUser;