import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";

export default function Home() {
  return (
    <div className="bg-gradient-to-b from-primary-50 to-white">
      {/* Hero Banner Slider */}
      <HeroSlider />

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Why Choose Our Academy?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-lg bg-primary-50 hover:shadow-lg transition duration-300">
              <div className="text-5xl mb-4">📖</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Expert Teachers
              </h3>
              <p className="text-gray-600">
                Learn from qualified and experienced Quran teachers who are native Arabic speakers
              </p>
            </div>
            <div className="text-center p-6 rounded-lg bg-primary-50 hover:shadow-lg transition duration-300">
              <div className="text-5xl mb-4">🕐</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Flexible Schedule
              </h3>
              <p className="text-gray-600">
                Choose your preferred time slots that fit your busy schedule
              </p>
            </div>
            <div className="text-center p-6 rounded-lg bg-primary-50 hover:shadow-lg transition duration-300">
              <div className="text-5xl mb-4">💻</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Online Learning
              </h3>
              <p className="text-gray-600">
                Learn from anywhere in the world with our interactive online platform
              </p>
            </div>
            <div className="text-center p-6 rounded-lg bg-primary-50 hover:shadow-lg transition duration-300">
              <div className="text-5xl mb-4">👥</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                One-on-One Sessions
              </h3>
              <p className="text-gray-600">
                Personalized attention with individual classes tailored to your learning pace
              </p>
            </div>
            <div className="text-center p-6 rounded-lg bg-primary-50 hover:shadow-lg transition duration-300">
              <div className="text-5xl mb-4">📚</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Comprehensive Curriculum
              </h3>
              <p className="text-gray-600">
                Structured courses covering Tajweed, Recitation, Memorization, and Tafseer
              </p>
            </div>
            <div className="text-center p-6 rounded-lg bg-primary-50 hover:shadow-lg transition duration-300">
              <div className="text-5xl mb-4">🎓</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Certificate of Completion
              </h3>
              <p className="text-gray-600">
                Receive recognized certificates upon course completion
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-brand-gold">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Start Your Quran Learning Journey?
          </h2>
          <p className="text-xl text-white opacity-90 mb-8">
            Join thousands of students learning Quran online with us
          </p>
          <Link
            href="/contact"
            className="bg-white hover:bg-gray-100 text-brand-gold px-8 py-3 rounded-lg text-lg font-semibold transition duration-300 inline-block"
          >
            Enroll Now
          </Link>
        </div>
      </section>
    </div>
  );
}

