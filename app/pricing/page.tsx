import Link from "next/link";

export default function Pricing() {
  const plans = [
    {
      name: "Basic Plan",
      price: "$55",
      period: "per month",
      features: [
        "5 classes per week",
        "20 minutes per session",
        "Quran Reading Basics",
        "Email support",
        "Progress tracking",
      ],
      popular: false,
    },
    {
      name: "Standard Plan",
      price: "$80",
      period: "per month",
      features: [
        "5 classes per week",
        "35 minutes per session",
        "All Beginner Courses",
        "Priority support",
        "Progress tracking",
        "Monthly progress report",
      ],
      popular: true,
    },
    {
      name: "Premium Plan (Hifz)",
      price: "$150",
      period: "per month",
      features: [
        "5 classes per week",
        "45 minutes per session",
        "All Courses Access",
        "24/7 support",
        "Advanced progress tracking",
        "Weekly progress report",
        "Certificate of completion",
        "One-on-one mentorship",
      ],
      popular: false,
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Pricing Plans
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the perfect plan that fits your learning goals and schedule
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-white rounded-lg shadow-lg hover:shadow-xl transition duration-300 overflow-hidden ${
                plan.popular ? "ring-4 ring-brand-gold scale-105" : ""
              }`}
            >
              {plan.popular && (
                <div className="bg-brand-gold text-white text-center py-2 font-semibold">
                  Most Popular
                </div>
              )}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {plan.name}
                </h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-gray-900">
                    {plan.price}
                  </span>
                  <span className="text-gray-600 ml-2">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <span className="text-brand-gold mr-2">✓</span>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`block w-full text-center px-6 py-3 rounded-lg font-semibold transition duration-300 ${
                    plan.popular
                      ? "bg-brand-gold hover:bg-primary-600 text-white"
                      : "bg-gray-200 hover:bg-gray-300 text-gray-900"
                  }`}
                >
                  Get Started
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white rounded-lg shadow-md p-8 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
            Special Offers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border-l-4 border-brand-gold pl-4">
              <h3 className="font-semibold text-gray-900 mb-2">
                Family Discount
              </h3>
              <p className="text-gray-600">
                Get 20% off when enrolling 2 or more family members
              </p>
            </div>
            <div className="border-l-4 border-brand-gold pl-4">
              <h3 className="font-semibold text-gray-900 mb-2">
                Annual Payment
              </h3>
              <p className="text-gray-600">
                Save 15% when you pay annually instead of monthly
              </p>
            </div>
            <div className="border-l-4 border-brand-gold pl-4">
              <h3 className="font-semibold text-gray-900 mb-2">
                Student Discount
              </h3>
              <p className="text-gray-600">
                Students get 10% off on all plans with valid student ID
              </p>
            </div>
            <div className="border-l-4 border-brand-gold pl-4">
              <h3 className="font-semibold text-gray-900 mb-2">
                Free Trial
              </h3>
              <p className="text-gray-600">
                Start with a free trial class to experience our teaching
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            Have questions about pricing? We're here to help!
          </p>
          <Link
            href="/contact"
            className="inline-block bg-brand-gold hover:bg-primary-600 text-white px-8 py-3 rounded-lg text-lg font-semibold transition duration-300"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}

