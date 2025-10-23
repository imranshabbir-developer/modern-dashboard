import React, { useState } from "react";
import ContractorAvailability from "./features/ContractorAvailability";

const ScheduleAvailability = () => {
  return (
    <>
      <div className="min-h-screen bg-primary-50 mt-3 p-3 sm:p-4 md:p-6 overflow-hidden">
        <div className="space-y-4 sm:space-y-5 md:space-y-6 max-w-full">
          {/* Top Section with Full Width Content */}
          <div className="w-full">
            {/* Main Content - Full Width */}
            <div className="space-y-4 sm:space-y-5 md:space-y-6">
              {/* Dashboard Cards */}
              <div className="rounded-2xl bg-white">
                <ContractorAvailability />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ScheduleAvailability;
