import React from 'react'

const PayoutSummary = () => {
  return (
    <div className="w-full">
      <div className="bg-white rounded-2xl p-4 sm:p-2 lg:p-8 shadow-sm border border-gray-100">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-xl lg:text-xl font-poppins font-medium text-gray-900 mb-4 sm:mb-0">
            Payout Summary
          </h2>
          <button className="bg-primary hover:bg-blue-800 text-white font-bold px-8 py-2 sm:px-8 sm:py-3 rounded-lg transition-colors duration-200 text-sm sm:text-base">
            Download
          </button>
        </div>

        {/* Payout Details Card */}
        <div className="bg-gray-50 rounded-xl p-4 sm:p-6 lg:p-8">
          <div className="space-y-3">
            {/* Total Paid Out */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <span className="text-base sm:text-base font-poppins font-medium mb-1 sm:mb-0">
                Total Paid Out :
              </span>
              <span className="text-sm sm:text-base font-normal font-poppins text-gray-600">
                $12,450
              </span>
            </div>

            {/* Pending Payout */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <span className="text-base sm:text-base font-poppins font-medium mb-1 sm:mb-0">
                Pending Payout
              </span>
              <span className="text-sm sm:text-base font-normal font-poppins text-gray-600">
                $2,150
              </span>
            </div>

            {/* Last Payment */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <span className="text-base sm:text-base font-poppins font-medium mb-1 sm:mb-0">
                Last Payment
              </span>
              <span className="text-sm sm:text-base font-poppins font-normal text-gray-600">
                Aug 25, 2025
              </span>
            </div>

            {/* Payment Method */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <span className="text-base sm:text-base font-poppins font-medium mb-1 sm:mb-0">
                Payment Method
              </span>
              <span className="text-sm sm:text-base font-normal font-poppins text-gray-600">
                Stripe (**** 1234)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PayoutSummary
