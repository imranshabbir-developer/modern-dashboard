import React, { useState } from 'react'

const AddDetail = ({ onClose, onAddService }) => {
  const [formData, setFormData] = useState({
    serviceName: '',
    description: '',
    category: '',
    difficulty: '',
    unit: '',
    pricePerUnit: '',
    estimatedTime: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Call the parent function to add service data
    onAddService(formData);
    // Reset form data
    setFormData({
      serviceName: '',
      description: '',
      category: '',
      difficulty: '',
      unit: '',
      pricePerUnit: '',
      estimatedTime: ''
    });
  };

  return (
    <div className="w-full">
      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Service Name */}
        <div>
          <input
            type="text"
            name="serviceName"
            value={formData.serviceName}
            onChange={handleInputChange}
            placeholder="Service Name"
            className="w-full px-4 py-3 bg-white border-0 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
          />
        </div>

        {/* Description */}
        <div>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Description"
            rows={4}
            className="w-full px-4 py-3 bg-white border-0 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 resize-none"
          />
        </div>

        {/* Category and Difficulty Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Category */}
          <div className="relative">
            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="w-full px-4 py-3 bg-white border-0 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 appearance-none cursor-pointer"
            >
              <option value="">Category</option>
              <option value="painting">Painting</option>
              <option value="plumbing">Plumbing</option>
              <option value="electrical">Electrical</option>
              <option value="carpentry">Carpentry</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Difficulty */}
          <div className="relative">
            <select
              name="difficulty"
              value={formData.difficulty}
              onChange={handleInputChange}
              className="w-full px-4 py-3 bg-white border-0 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 appearance-none cursor-pointer"
            >
              <option value="">Difficulty</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Unit and Price per Unit Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Unit */}
          <div>
            <input
              type="text"
              name="unit"
              value={formData.unit}
              onChange={handleInputChange}
              placeholder="Unit"
              className="w-full px-4 py-3 bg-white border-0 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
            />
          </div>

          {/* Price per Unit */}
          <div>
            <input
              type="text"
              name="pricePerUnit"
              value={formData.pricePerUnit}
              onChange={handleInputChange}
              placeholder="Price per Unit"
              className="w-full px-4 py-3 bg-white border-0 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
            />
          </div>
        </div>

        {/* Estimated Time */}
        <div>
          <input
            type="text"
            name="estimatedTime"
            value={formData.estimatedTime}
            onChange={handleInputChange}
            placeholder="Estimated Time"
            className="w-full px-4 py-3 bg-white border-0 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-3 text-gray-600 border border-gray-400 rounded-xl hover:bg-gray-50 transition-colors font-medium w-[8rem]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium"
          >
            Add Service
          </button>
        </div>
      </form>
    </div>
  )
}

export default AddDetail
