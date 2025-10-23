import React from "react";
import ServiceCatalog from "./features/ServiceCatalog";

const ServiceCatalogPage = () => {
  return (
    <div className="min-h-screen bg-primary-50 mt-3 p-3 sm:p-4 md:p-6 overflow-x-hidden">
      
        {/* Main Content */}
        <div className="w-full">
          <div className="bg-white rounded-[1.5rem] p-4 sm:p-6 shadow-sm">
            <div className="py-4">
              <ServiceCatalog />  
          
              
            </div>
          </div>
        </div>
    
    </div>
  );
};

export default ServiceCatalogPage;
