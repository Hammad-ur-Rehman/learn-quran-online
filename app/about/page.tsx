import Link from "next/link";
import Image from "next/image";

export default function About() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-brand-gold to-primary-700">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
            About Our Academy
          </h1>
          <p className="text-xl sm:text-2xl text-white/90 max-w-3xl mx-auto">
            Dedicated to providing quality Quran education to students worldwide
          </p>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-primary-50 rounded-lg p-8 border-l-4 border-brand-gold">
              <div className="text-4xl mb-4">🎯</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed">
                Our mission is to provide accessible, high-quality Quran education to students of all ages and backgrounds around the world. We strive to make learning the Holy Quran convenient, engaging, and spiritually enriching through our online platform, connecting passionate students with expert teachers fluent in English and Urdu.
              </p>
            </div>
            <div className="bg-primary-50 rounded-lg p-8 border-l-4 border-brand-gold">
              <div className="text-4xl mb-4">👁️</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h2>
              <p className="text-gray-600 leading-relaxed">
                To become a leading online Quran academy that empowers millions of Muslims worldwide to learn, understand, and connect with the Holy Quran. We envision a global community where Quranic knowledge is accessible to everyone, regardless of their location or circumstances.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Who We Are</h2>
            <div className="w-24 h-1 bg-brand-gold mx-auto"></div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-8 md:p-12">
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Online Quran Academy is a dedicated platform committed to spreading the knowledge of the Holy Quran to students across the globe. Founded with the goal of making Quranic education accessible and convenient, we connect passionate learners with experienced teachers who are fluent in both English and Urdu.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              We understand that learning the Quran is a sacred journey, and we're here to guide you every step of the way. Whether you're a beginner starting with Norani Qaida, advancing to Quran reading, or pursuing the noble goal of Hifz (memorization), our comprehensive curriculum and personalized approach ensure your success.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our academy combines traditional teaching methods with modern technology to create an optimal learning experience. We believe that every student deserves quality education delivered with patience, care, and dedication.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
            <div className="w-24 h-1 bg-brand-gold mx-auto mb-8"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              What sets our academy apart from others
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-lg bg-primary-50 hover:shadow-lg transition duration-300">
              <div className="text-5xl mb-4">👨‍🏫</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Expert Teachers
              </h3>
              <p className="text-gray-600">
                Our qualified teachers are fluent in English and Urdu, making learning accessible to students from diverse backgrounds. They bring years of experience and a deep understanding of Quranic teachings.
              </p>
            </div>
            <div className="text-center p-6 rounded-lg bg-primary-50 hover:shadow-lg transition duration-300">
              <div className="text-5xl mb-4">🌍</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Global Reach
              </h3>
              <p className="text-gray-600">
                Learn from anywhere in the world. Our online platform removes geographical barriers, allowing you to access quality Quran education regardless of your location.
              </p>
            </div>
            <div className="text-center p-6 rounded-lg bg-primary-50 hover:shadow-lg transition duration-300">
              <div className="text-5xl mb-4">⏰</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Flexible Scheduling
              </h3>
              <p className="text-gray-600">
                We understand busy schedules. Choose class times that work for you, whether early morning, afternoon, or evening. Your convenience is our priority.
              </p>
            </div>
            <div className="text-center p-6 rounded-lg bg-primary-50 hover:shadow-lg transition duration-300">
              <div className="text-5xl mb-4">📚</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Comprehensive Curriculum
              </h3>
              <p className="text-gray-600">
                From Norani Qaida to advanced Hifz programs, our structured curriculum covers all levels. Each course is designed to build upon previous knowledge systematically.
              </p>
            </div>
            <div className="text-center p-6 rounded-lg bg-primary-50 hover:shadow-lg transition duration-300">
              <div className="text-5xl mb-4">👥</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Personalized Learning
              </h3>
              <p className="text-gray-600">
                One-on-one sessions ensure personalized attention and allow teachers to adapt to each student's learning pace and style for optimal progress.
              </p>
            </div>
            <div className="text-center p-6 rounded-lg bg-primary-50 hover:shadow-lg transition duration-300">
              <div className="text-5xl mb-4">🎓</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Recognized Certificates
              </h3>
              <p className="text-gray-600">
                Upon course completion, receive recognized certificates that acknowledge your achievements and progress in Quranic studies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-brand-gold">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Our Core Values</h2>
            <div className="w-24 h-1 bg-white mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center text-white">
              <div className="text-3xl mb-3">🕌</div>
              <h3 className="font-semibold text-lg mb-2">Respect</h3>
              <p className="text-white/90 text-sm">
                Treating the Quran and our students with utmost respect and dignity
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center text-white">
              <div className="text-3xl mb-3">💎</div>
              <h3 className="font-semibold text-lg mb-2">Quality</h3>
              <p className="text-white/90 text-sm">
                Maintaining highest standards in teaching and curriculum
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center text-white">
              <div className="text-3xl mb-3">❤️</div>
              <h3 className="font-semibold text-lg mb-2">Dedication</h3>
              <p className="text-white/90 text-sm">
                Committed to our students' success and spiritual growth
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center text-white">
              <div className="text-3xl mb-3">🤝</div>
              <h3 className="font-semibold text-lg mb-2">Integrity</h3>
              <p className="text-white/90 text-sm">
                Conducting our services with honesty and transparency
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Teaching Methodology Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Teaching Methodology</h2>
            <div className="w-24 h-1 bg-brand-gold mx-auto mb-8"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <span className="text-brand-gold text-2xl mr-3">1.</span>
                Structured Learning Path
              </h3>
              <p className="text-gray-600 leading-relaxed">
                We follow a well-structured curriculum that progresses from basics (Norani Qaida) to advanced levels (Hifz). Each stage builds upon the previous one, ensuring a solid foundation.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <span className="text-brand-gold text-2xl mr-3">2.</span>
                Interactive Sessions
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Our online classes are interactive and engaging. Students can ask questions, practice recitation, and receive immediate feedback from their teachers.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <span className="text-brand-gold text-2xl mr-3">3.</span>
                Regular Progress Tracking
              </h3>
              <p className="text-gray-600 leading-relaxed">
                We monitor each student's progress through regular assessments and provide detailed progress reports to help track improvement and identify areas that need attention.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <span className="text-brand-gold text-2xl mr-3">4.</span>
                Multilingual Support
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Our teachers communicate fluently in English and Urdu, making it easier for students from different linguistic backgrounds to understand and learn effectively.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join our community of students who are learning and connecting with the Holy Quran every day
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/courses"
              className="bg-brand-gold hover:bg-primary-600 text-white px-8 py-3 rounded-lg text-lg font-semibold transition duration-300"
            >
              Explore Courses
            </Link>
            <Link
              href="/contact"
              className="bg-white hover:bg-gray-100 text-brand-gold border-2 border-brand-gold px-8 py-3 rounded-lg text-lg font-semibold transition duration-300"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

