import { useState } from 'react'

const BillingPage = () => {
  const [selectedCoupon, setSelectedCoupon] = useState('WELCOME20')

  const [formData, setFormData] = useState({
    companyName: '',
    email: '',
  })

  const subtotal = 14999
  const tax = 1079

  const discount = selectedCoupon === 'WELCOME20' ? 3000 : 7500

  const finalTotal = subtotal + tax - discount

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSave = () => {
    if (!formData.companyName || !formData.email) {
      alert('Please fill required fields')
      return
    }

    alert('Details Saved Successfully!')
  }

  return (
    <div className="max-w-[1280px] mx-auto p-6">
      <p className="text-sm text-gray-500 mb-6 cursor-pointer">
        ← Back to plans
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT SECTION */}

        <div className="lg:col-span-2 bg-white rounded-xl p-8 shadow-sm">
          <h1 className="text-4xl font-semibold mb-10 text-gray-900">
            Review your details
          </h1>

          <h2 className="text-xl font-medium mb-8 text-gray-800">
            Billing Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Company Name */}
            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Company Name
              </label>

              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="abhigyan"
                className="w-full border border-gray-300 rounded-md p-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm text-gray-600 mb-2">Email</label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="abhigyan@email.com"
                className="w-full border border-gray-300 rounded-md p-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* GST */}
            <div>
              <label className="block text-sm text-gray-600 mb-2">
                GST Number
              </label>

              <input
                type="text"
                placeholder="GST Number"
                className="w-full border border-gray-300 rounded-md p-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* PAN */}
            <div>
              <label className="block text-sm text-gray-600 mb-2">
                PAN Number
              </label>

              <input
                type="text"
                placeholder="PAN Number"
                className="w-full border border-gray-300 rounded-md p-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* House */}
            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Premise/House no.
              </label>

              <input
                type="text"
                placeholder="Premise/House no."
                className="w-full border border-gray-300 rounded-md p-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* Street */}
            <div>
              <label className="block text-sm text-gray-600 mb-2">Street</label>

              <input
                type="text"
                placeholder="Street"
                className="w-full border border-gray-300 rounded-md p-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* State */}
            <div>
              <label className="block text-sm text-gray-600 mb-2">State</label>

              <select className="w-full border border-gray-300 rounded-md p-3 outline-none">
                <option>Select state</option>
                <option>Andhra Pradesh</option>
                <option>Telangana</option>
                <option>Karnataka</option>
                <option>Tamil Nadu</option>
                <option>Maharashtra</option>
                <option>Kerala</option>
              </select>
            </div>

            {/* City */}
            <div>
              <label className="block text-sm text-gray-600 mb-2">City</label>

              <select className="w-full border border-gray-300 rounded-md p-3 outline-none">
                <option>Select city</option>
                <option>Vijayawada</option>
                <option>Hyderabad</option>
                <option>Bangalore</option>
                <option>Chennai</option>
                <option>Mumbai</option>
                <option>Kochi</option>
              </select>
            </div>

            {/* Country */}
            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Country
              </label>

              <select className="w-full border border-gray-300 rounded-md p-3 outline-none">
                <option>India</option>
                <option>USA</option>
                <option>Canada</option>
                <option>UK</option>
                <option>Australia</option>
              </select>
            </div>

            {/* Pincode */}
            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Pin Code
              </label>

              <input
                type="text"
                placeholder="Pincode"
                className="w-full border border-gray-300 rounded-md p-3 outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {/* Buttons */}

          <div className="flex justify-end gap-4 mt-10">
            <button className="border border-gray-300 px-6 py-3 rounded-md hover:bg-gray-100">
              Cancel
            </button>

            <button
              onClick={handleSave}
              className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700"
            >
              Save Details
            </button>
          </div>
        </div>

        {/* RIGHT SECTION */}

        <div className="bg-white rounded-xl p-6 h-fit shadow-sm">
          <h2 className="text-3xl font-semibold mb-6 text-gray-900">
            Order Summary
          </h2>

          {/* Plan Card */}

          <div className="border border-gray-300 rounded-xl p-5">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-4xl font-bold text-gray-900">₹4,999</h3>

                <p className="text-gray-500 mt-1">/month</p>
              </div>

              <div className="text-right">
                <p className="text-xs text-blue-600 font-semibold">
                  SELECTED PLAN
                </p>

                <h4 className="font-semibold text-xl mt-1">Startup</h4>
              </div>
            </div>

            <button className="w-full mt-6 border border-blue-500 text-blue-600 py-3 rounded-full hover:bg-blue-50">
              Upgrade to Growth Plan
            </button>
          </div>

          {/* Wallet Balance */}

          <div className="mt-6 border border-gray-200 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Wallet Balance</p>

                <h4 className="font-semibold text-gray-800 mt-1">
                  ₹500 Available
                </h4>
              </div>

              <button className="border border-blue-500 text-blue-600 px-5 py-2 rounded-md hover:bg-blue-50">
                Apply
              </button>
            </div>
          </div>

          {/* Coupon Section */}

          <div className="mt-6 border border-gray-200 rounded-xl">
            <div className="p-4 border-b border-gray-200">
              <h3 className="font-medium text-gray-800">Apply Coupon</h3>
            </div>

            <div className="p-4">
              <div className="flex gap-3 mb-4">
                <input
                  type="text"
                  placeholder="Enter coupon code"
                  className="flex-1 border border-gray-300 rounded-md p-3 outline-none focus:border-blue-500"
                />

                <button className="bg-blue-600 text-white px-5 rounded-md">
                  Apply
                </button>
              </div>

              {/* Coupon Cards */}

              <div className="space-y-3">
                <div className="border border-blue-500 rounded-lg p-3 flex justify-between items-center">
                  <div>
                    <h4 className="font-semibold">WELCOME20</h4>

                    <p className="text-sm text-gray-500">
                      20% off on first month
                    </p>
                  </div>

                  <input
                    type="radio"
                    checked={selectedCoupon === 'WELCOME20'}
                    onChange={() => setSelectedCoupon('WELCOME20')}
                  />
                </div>

                <div className="border border-gray-300 rounded-lg p-3 flex justify-between items-center">
                  <div>
                    <h4 className="font-semibold">ANNUAL50</h4>

                    <p className="text-sm text-gray-500">
                      50% off on annual plans
                    </p>
                  </div>

                  <input
                    type="radio"
                    checked={selectedCoupon === 'ANNUAL50'}
                    onChange={() => setSelectedCoupon('ANNUAL50')}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Pricing */}

          <div className="mt-8 space-y-5 border-t border-gray-200 pt-6">
            <div className="flex justify-between text-gray-700">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div className="flex justify-between text-gray-700">
              <span>Tax (18% GST)</span>
              <span>₹{tax}</span>
            </div>

            <div className="flex justify-between text-gray-700">
              <span>Discount</span>

              <span className="text-green-600">-₹{discount}</span>
            </div>

            <div className="flex justify-between text-3xl font-bold pt-2">
              <span>Total due today</span>

              <span className="text-blue-600">₹{finalTotal}</span>
            </div>

            <button className="w-full bg-blue-600 text-white py-4 rounded-md mt-4 hover:bg-blue-700">
              Proceed to Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BillingPage
