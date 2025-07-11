import { Smartphone, Download, MessageSquare } from 'lucide-react';

const MobileAppShowcase = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Healthcare at Your Fingertips
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Download the Medinex mobile app for seamless access to your medical records, 
            appointment scheduling, and direct communication with healthcare providers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Mobile App Mockups */}
          <div className="relative">
            <div className="flex justify-center space-x-6">
              {/* Phone 1 - Patient Dashboard */}
              <div className="relative">
                <div className="w-64 h-[500px] bg-gray-900 rounded-[2.5rem] p-2 shadow-2xl">
                  <div className="w-full h-full bg-white rounded-[2rem] overflow-hidden">
                    {/* Status bar */}
                    <div className="bg-blue-600 h-24 flex items-end pb-4 px-6">
                      <div className="text-white">
                        <h3 className="font-semibold text-lg">Good morning,</h3>
                        <p className="text-blue-100">Sarah!</p>
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="p-6 space-y-4">
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <span className="text-sm font-medium text-green-800">Next Appointment</span>
                        </div>
                        <p className="text-sm text-green-700 mt-1">Dr. Johnson - 2:00 PM</p>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="bg-gray-50 rounded-lg p-3">
                          <div className="w-20 h-2 bg-gray-300 rounded mb-2"></div>
                          <div className="w-32 h-2 bg-gray-200 rounded"></div>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-3">
                          <div className="w-24 h-2 bg-gray-300 rounded mb-2"></div>
                          <div className="w-28 h-2 bg-gray-200 rounded"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Phone 2 - Doctor Chat */}
              <div className="relative lg:mt-12">
                <div className="w-64 h-[500px] bg-gray-900 rounded-[2.5rem] p-2 shadow-2xl">
                  <div className="w-full h-full bg-white rounded-[2rem] overflow-hidden">
                    {/* Header */}
                    <div className="bg-blue-600 h-20 flex items-center px-6">
                      <div className="w-10 h-10 bg-blue-400 rounded-full mr-3"></div>
                      <div className="text-white">
                        <h3 className="font-semibold">Dr. Adebayo</h3>
                        <p className="text-blue-100 text-sm">Online</p>
                      </div>
                    </div>
                    
                    {/* Chat content */}
                    <div className="p-4 space-y-3 h-full bg-gray-50">
                      <div className="bg-white rounded-lg p-3 ml-12 shadow-sm">
                        <div className="w-32 h-2 bg-gray-200 rounded mb-2"></div>
                        <div className="w-24 h-2 bg-gray-300 rounded"></div>
                      </div>
                      <div className="bg-blue-600 rounded-lg p-3 mr-12">
                        <div className="w-28 h-2 bg-blue-400 rounded mb-2"></div>
                        <div className="w-20 h-2 bg-blue-300 rounded"></div>
                      </div>
                      <div className="bg-white rounded-lg p-3 ml-12 shadow-sm">
                        <div className="w-36 h-2 bg-gray-200 rounded"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Smartphone className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Complete Medical Records
                </h3>
                <p className="text-gray-600">
                  Access your complete medical history from all healthcare providers in one secure location.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-green-100 p-3 rounded-lg">
                <Download className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Easy Appointment Booking
                </h3>
                <p className="text-gray-600">
                  Schedule appointments with doctors, receive reminders, and manage your healthcare calendar.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-purple-100 p-3 rounded-lg">
                <MessageSquare className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Direct Doctor Communication
                </h3>
                <p className="text-gray-600">
                  Chat securely with your healthcare providers, ask questions, and get medical advice.
                </p>
              </div>
            </div>

            <div className="pt-6">
              <button className="bg-gray-900 text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors font-semibold inline-flex items-center">
                <Download className="mr-2 h-5 w-5" />
                Coming Soon to App Stores
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileAppShowcase;
