import React, { useState } from 'react'
import AddDetail from './AddDetail'

const ServiceCatalog = () => {
  const [services, setServices] = useState([
    {
      id: 1,
      title: "Interior Painting",
      description: "Licensed general contractor with 15+ years experience in residential and commercial construction.",
      price: "$2,500 - $3,500",
      status: "Pending"
    },
    {
      id: 2,
      title: "Interior Painting",
      description: "Licensed general contractor with 15+ years experience in residential and commercial construction.",
      price: "$2,500 - $3,500",
      status: "Pending"
    },
    {
      id: 3,
      title: "Interior Painting",
      description: "Licensed general contractor with 15+ years experience in residential and commercial construction.",
      price: "$2,500 - $3,500",
      status: "Pending"
    }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddService = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleAddServiceData = (serviceData) => {
    const newService = {
      id: Date.now(),
      title: serviceData.serviceName || "New Service",
      description: serviceData.description || "Service description",
      price: serviceData.pricePerUnit ? `$${serviceData.pricePerUnit}` : "$0 - $0",
      status: "Pending"
    };
    setServices([...services, newService]);
    setIsModalOpen(false);
  };

  const handleDeleteService = (id) => {
    setServices(services.filter(service => service.id !== id));
  };

  const handleEditService = (id) => {
    // Edit functionality can be implemented here
    console.log("Edit service:", id);
  };

  return (
    <div className="w-full px-4 lg:px-0">
      {/* Header Section */}
      <div className="flex items-center justify-between mb-4 lg:mb-6">
        <h1 className="text-lg md:text-xl font-medium font-poppins text-gray-900">
          Service Catalog
        </h1>
        <div className="w-6 h-6 lg:w-8 lg:h-8 flex items-center justify-center">
        <svg width="27" height="19" viewBox="0 0 27 19" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 lg:w-6 lg:h-6">
<path fill-rule="evenodd" clip-rule="evenodd" d="M18.0312 0.448242C15.8497 0.448242 14.0152 2.01189 13.592 4.07324H1.71875C1.21825 4.07324 0.8125 4.47899 0.8125 4.97949C0.8125 5.48 1.21825 5.88574 1.71875 5.88574H13.592C14.0152 7.94709 15.8497 9.51074 18.0312 9.51074C20.2128 9.51074 22.0473 7.94709 22.4705 5.88574H25.2812C25.7818 5.88574 26.1875 5.48 26.1875 4.97949C26.1875 4.47899 25.7818 4.07324 25.2812 4.07324H22.4705C22.0473 2.01189 20.2128 0.448242 18.0312 0.448242ZM18.0312 2.26074C19.5435 2.26074 20.75 3.46726 20.75 4.97949C20.75 6.49172 19.5435 7.69824 18.0312 7.69824C16.519 7.69824 15.3125 6.49172 15.3125 4.97949C15.3125 3.46726 16.519 2.26074 18.0312 2.26074Z" fill="#1D4ED8"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M8.96875 9.51074C6.78723 9.51074 4.95266 11.0744 4.52954 13.1357H1.71875C1.21825 13.1357 0.8125 13.5415 0.8125 14.042C0.8125 14.5425 1.21825 14.9482 1.71875 14.9482H4.52954C4.95266 17.0096 6.78723 18.5732 8.96875 18.5732C11.1503 18.5732 12.9848 17.0096 13.408 14.9482H25.2812C25.7818 14.9482 26.1875 14.5425 26.1875 14.042C26.1875 13.5415 25.7818 13.1357 25.2812 13.1357H13.408C12.9848 11.0744 11.1503 9.51074 8.96875 9.51074ZM8.96875 11.3232C10.481 11.3232 11.6875 12.5298 11.6875 14.042C11.6875 15.5542 10.481 16.7607 8.96875 16.7607C7.45652 16.7607 6.25 15.5542 6.25 14.042C6.25 12.5298 7.45652 11.3232 8.96875 11.3232Z" fill="#1D4ED8"/>
</svg>

        </div>
      </div>

      {/* Add New Service Section */}
      <div className="bg-[#F9FAFE] rounded-2xl p-3 lg:p-4 mb-4 lg:mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 lg:gap-0">
          <div className="flex-1">
            <span className="text-gray-600 text-xs md:text-sm font-poppins">
              Expand Your Services
            </span>
          </div>
          <button
            onClick={handleAddService}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 lg:px-6 py-2 rounded-lg transition-colors duration-200 text-xs md:text-sm w-full md:w-auto"
          >
            Add New
          </button>
        </div>
      </div>

      {/* Services List */}
      <div className="space-y-3 lg:space-y-4">
        {services.map((service) => (
          <div key={service.id} className="bg-[#F9FAFE] rounded-2xl p-4 lg:p-6 shadow-sm my-2 lg:my-4">
            {/* Top Section - Title and Status */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3 lg:mb-4 gap-2 lg:gap-0">
              <h3 className="text-lg md:text-xl font-medium font-poppins text-gray-900">
                {service.title}
              </h3>
              <span className="inline-flex items-center px-3 lg:px-4 py-1 lg:py-2 rounded-full text-xs font-semibold font-poppins bg-[#FEF3C7] text-[#B17444] w-fit">
                {service.status}
              </span>
            </div>
            
            {/* Main Content - Description, Price, and Buttons in one line */}
            <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6">
              {/* Description and Price Section */}
              <div className="flex flex-col md:flex-row md:items-start gap-2 lg:gap-3 flex-1">
                {/* Description Section */}
                <div className="flex-1">
                  <span className="text-xs md:text-sm font-medium text-gray-700 block mb-1">Description</span>
                  <p className="text-xs font-normal font-poppins text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
                
                {/* Price Section */}
                <div className="flex-shrink-0 mr-34 lg:mr-48">
                  <span className="text-xs md:text-sm font-medium text-gray-700 block mb-1">Price</span>
                  <span className="text-sm md:text-base font-poppins font-medium text-primary">
                    {service.price}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col md:flex-row gap-2 md:gap-3 flex-shrink-0">
                <button
                  onClick={() => handleDeleteService(service.id)}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 lg:px-6 py-2 rounded-lg transition-colors font-poppins duration-200 text-xs md:text-sm w-full md:w-20 lg:w-24"
                >
                  Delete
                </button>
                <button
                  onClick={() => handleEditService(service.id)}
                  className="bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold px-4 lg:px-6 py-2 font-poppins rounded-lg transition-colors duration-200 text-xs md:text-sm w-full md:w-20 lg:w-24"
                >
                  Edit
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {services.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No services yet</h3>
          <p className="text-gray-500">Add your first service to get started</p>
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-[#F9FAFE] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex justify-between items-center p-6  border-gray-200">
              <h2 className="text-xl font-semibold font-poppins text-gray-900">Add Detail</h2>
              <button
                onClick={handleCloseModal}
                className="text-gray-400 hover:text-gray-600 transition-all duration-300 hover:rotate-180"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            {/* Modal Content */}
            <div className="p-6">
              <AddDetail onClose={handleCloseModal} onAddService={handleAddServiceData} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ServiceCatalog
