import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FiBarChart2, FiCheck, FiClock, FiUsers, FiZap, FiShield } from "react-icons/fi";

function Landing() {
  const { isAuthenticated } = useSelector((state) => state.auth);

  const features = [
    {
      icon: <FiZap className="w-6 h-6" />,
      title: "Quick Setup",
      description: "Create professional surveys in minutes with our intuitive builder"
    },
    {
      icon: <FiUsers className="w-6 h-6" />,
      title: "Easy Sharing",
      description: "Share surveys via unique links with anyone, no account required"
    },
    {
      icon: <FiBarChart2 className="w-6 h-6" />,
      title: "Real-time Analytics",
      description: "Track responses and gain insights with built-in analytics"
    },
    {
      icon: <FiShield className="w-6 h-6" />,
      title: "Secure & Private",
      description: "Enterprise-grade security to protect your data and respondents"
    },
    {
      icon: <FiClock className="w-6 h-6" />,
      title: "Flexible Timing",
      description: "Set expiration dates and control survey availability"
    },
    {
      icon: <FiCheck className="w-6 h-6" />,
      title: "Multiple Question Types",
      description: "Rating scales, text, multiple choice, and yes/no questions"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Collect Feedback
            <span className="block text-primary-200">Seamlessly</span>
          </h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto mb-8">
            Create, share, and analyze surveys with ease. Get valuable insights from your audience in minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {isAuthenticated ? (
              <Link to="/surveys" className="btn-primary bg-white text-primary-700 hover:bg-primary-50 px-8 py-3 text-lg">
                Go to Dashboard
              </Link>
            ) : (
              <>
                <a href="/auth/google" className="btn-primary bg-white text-primary-700 hover:bg-primary-50 px-8 py-3 text-lg">
                  Get Started Free
                </a>
                <a
                  href="#features"
                  className="btn-secondary border-white text-white hover:bg-white/10 px-8 py-3 text-lg"
                >
                  Learn More
                </a>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Powerful features to help you collect and analyze feedback effectively
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card p-6 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of users who trust Seamless Feedback for their survey needs
          </p>
          {!isAuthenticated ? (
            <a href="/auth/google" className="btn-primary px-8 py-3 text-lg">
              Sign Up with Google
            </a>
          ) : (
            <Link to="/surveys/new" className="btn-primary px-8 py-3 text-lg">
              Create Your First Survey
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}

export default Landing;
