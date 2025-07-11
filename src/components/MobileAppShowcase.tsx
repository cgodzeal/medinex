
import { Smartphone, Download, MessageSquare } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

const MobileAppShowcase = () => {
  const appScreens = [
    {
      id: 1,
      title: 'Patient Dashboard',
      content: (
        <div className="w-full h-full bg-white rounded-[2rem] overflow-hidden">
          {/* Status bar */}
          <div className="bg-blue-600 h-20 sm:h-24 flex items-end pb-3 sm:pb-4 px-4 sm:px-6">
            <div className="text-white">
              <h3 className="font-semibold text-base sm:text-lg">Good morning,</h3>
              <p className="text-blue-100 text-sm">Sarah!</p>
            </div>
          </div>
          
          {/* Content */}
          <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 sm:p-4">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-xs sm:text-sm font-medium text-green-800">Next Appointment</span>
              </div>
              <p className="text-xs sm:text-sm text-green-700 mt-1">Dr. Johnson - 2:00 PM</p>
            </div>
            
            <div className="space-y-3">
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="w-16 sm:w-20 h-2 bg-gray-300 rounded mb-2"></div>
                <div className="w-24 sm:w-32 h-2 bg-gray-200 rounded"></div>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="w-20 sm:w-24 h-2 bg-gray-300 rounded mb-2"></div>
                <div className="w-20 sm:w-28 h-2 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 2,
      title: 'Doctor Chat',
      content: (
        <div className="w-full h-full bg-white rounded-[2rem] overflow-hidden">
          {/* Header */}
          <div className="bg-blue-600 h-16 sm:h-20 flex items-center px-4 sm:px-6">
            <div className="w-8 sm:w-10 h-8 sm:h-10 bg-blue-400 rounded-full mr-3"></div>
            <div className="text-white">
              <h3 className="font-semibold text-sm sm:text-base">Dr. Adebayo</h3>
              <p className="text-blue-100 text-xs sm:text-sm">Online</p>
            </div>
          </div>
          
          {/* Chat content */}
          <div className="p-3 sm:p-4 space-y-3 h-full bg-gray-50">
            <div className="bg-white rounded-lg p-3 ml-8 sm:ml-12 shadow-sm">
              <div className="w-24 sm:w-32 h-2 bg-gray-200 rounded mb-2"></div>
              <div className="w-16 sm:w-24 h-2 bg-gray-300 rounded"></div>
            </div>
            <div className="bg-blue-600 rounded-lg p-3 mr-8 sm:mr-12">
              <div className="w-20 sm:w-28 h-2 bg-blue-400 rounded mb-2"></div>
              <div className="w-12 sm:w-20 h-2 bg-blue-300 rounded"></div>
            </div>
            <div className="bg-white rounded-lg p-3 ml-8 sm:ml-12 shadow-sm">
              <div className="w-28 sm:w-36 h-2 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 3,
      title: 'Medical Records',
      content: (
        <div className="w-full h-full bg-white rounded-[2rem] overflow-hidden">
          {/* Header */}
          <div className="bg-blue-600 h-16 sm:h-20 flex items-center px-4 sm:px-6">
            <div className="text-white">
              <h3 className="font-semibold text-sm sm:text-base">Medical Records</h3>
              <p className="text-blue-100 text-xs sm:text-sm">All your health data</p>
            </div>
          </div>
          
          {/* Records content */}
          <div className="p-3 sm:p-4 space-y-3">
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span className="text-xs sm:text-sm font-medium text-purple-800">Lab Results</span>
              </div>
              <div className="w-20 sm:w-28 h-2 bg-purple-200 rounded"></div>
            </div>
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className="text-xs sm:text-sm font-medium text-orange-800">Prescriptions</span>
              </div>
              <div className="w-24 sm:w-32 h-2 bg-orange-200 rounded"></div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-xs sm:text-sm font-medium text-blue-800">Appointments</span>
              </div>
              <div className="w-28 sm:w-36 h-2 bg-blue-200 rounded"></div>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <section className="py-12 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Healthcare at Your Fingertips
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Download the Medinex mobile app for seamless access to your medical records, 
            appointment scheduling, and direct communication with healthcare providers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Mobile App Carousel */}
          <div className="relative">
            <Carousel className="w-full max-w-sm mx-auto lg:max-w-none">
              <CarouselContent>
                {appScreens.map((screen) => (
                  <CarouselItem key={screen.id} className="flex justify-center">
                    <div className="relative">
                      <div className="w-56 h-[400px] sm:w-64 sm:h-[500px] bg-gray-900 rounded-[2rem] sm:rounded-[2.5rem] p-2 shadow-2xl">
                        {screen.content}
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden sm:flex -left-12" />
              <CarouselNext className="hidden sm:flex -right-12" />
            </Carousel>
            
            {/* Mobile indicators */}
            <div className="flex justify-center mt-4 space-x-2 sm:hidden">
              {appScreens.map((_, index) => (
                <div key={index} className="w-2 h-2 bg-gray-300 rounded-full"></div>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="space-y-6 sm:space-y-8">
            <div className="flex items-start space-x-4">
              <div className="bg-blue-100 p-2 sm:p-3 rounded-lg flex-shrink-0">
                <Smartphone className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                  Complete Medical Records
                </h3>
                <p className="text-sm sm:text-base text-gray-600">
                  Access your complete medical history from all healthcare providers in one secure location.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-green-100 p-2 sm:p-3 rounded-lg flex-shrink-0">
                <Download className="h-5 w-5 sm:h-6 sm:w-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                  Easy Appointment Booking
                </h3>
                <p className="text-sm sm:text-base text-gray-600">
                  Schedule appointments with doctors, receive reminders, and manage your healthcare calendar.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-purple-100 p-2 sm:p-3 rounded-lg flex-shrink-0">
                <MessageSquare className="h-5 w-5 sm:h-6 sm:w-6 text-purple-600" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                  Direct Doctor Communication
                </h3>
                <p className="text-sm sm:text-base text-gray-600">
                  Chat securely with your healthcare providers, ask questions, and get medical advice.
                </p>
              </div>
            </div>

            <div className="pt-4 sm:pt-6">
              <button className="w-full sm:w-auto bg-gray-900 text-white px-6 sm:px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors font-semibold inline-flex items-center justify-center">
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
