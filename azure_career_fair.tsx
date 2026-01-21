import React, { useState } from 'react';
import { Cloud, Brain, Database, Lock, Zap, Trophy, Star, CheckCircle, ArrowRight, Lightbulb, Users, Target } from 'lucide-react';

const AzurePresentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [score, setScore] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [showQuizResults, setShowQuizResults] = useState(false);
  const [caseStudyAnswer, setCaseStudyAnswer] = useState('');
  const [showCaseResults, setShowCaseResults] = useState(false);

  const slides = [
    // Welcome Slide
    {
      type: 'welcome',
      title: 'Welcome to Azure Cloud Adventure! ☁️',
      content: (
        <div className="text-center space-y-8">
          <div className="flex justify-center">
            <Cloud className="w-32 h-32 text-blue-500 animate-bounce" />
          </div>
          <h2 className="text-4xl font-bold text-blue-600">Let's Explore the Cloud Together!</h2>
          <p className="text-xl text-gray-700">Get ready for an interactive journey through Microsoft Azure</p>
          <div className="bg-yellow-100 p-6 rounded-lg border-2 border-yellow-400">
            <Trophy className="w-12 h-12 text-yellow-600 mx-auto mb-3" />
            <p className="text-lg font-semibold">Earn points for participation and correct answers! 🎯</p>
          </div>
        </div>
      )
    },
    
    // Session 1 Slides
    {
      type: 'content',
      session: 1,
      title: 'What is Azure Cloud? 🌐',
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">Think of Azure as a Giant Computer in the Sky!</h3>
            <p className="text-lg">Instead of buying expensive computers and servers, you rent computing power from Microsoft's massive data centers around the world.</p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-300">
              <CheckCircle className="w-8 h-8 text-blue-600 mb-2" />
              <h4 className="font-bold text-lg mb-2">Pay Only What You Use</h4>
              <p className="text-sm">Like a water bill - use more, pay more!</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg border-2 border-green-300">
              <Zap className="w-8 h-8 text-green-600 mb-2" />
              <h4 className="font-bold text-lg mb-2">Scale Instantly</h4>
              <p className="text-sm">Need more power? Get it in seconds!</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg border-2 border-purple-300">
              <Lock className="w-8 h-8 text-purple-600 mb-2" />
              <h4 className="font-bold text-lg mb-2">Super Secure</h4>
              <p className="text-sm">Microsoft protects your data 24/7</p>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg border-2 border-orange-300">
              <Cloud className="w-8 h-8 text-orange-600 mb-2" />
              <h4 className="font-bold text-lg mb-2">Access Anywhere</h4>
              <p className="text-sm">Work from home, office, or beach!</p>
            </div>
          </div>
        </div>
      )
    },
    
    {
      type: 'content',
      session: 1,
      title: 'Core Azure Services - The Building Blocks 🧱',
      content: (
        <div className="space-y-4">
          <div className="bg-blue-100 p-5 rounded-lg border-l-4 border-blue-600">
            <div className="flex items-center gap-3 mb-2">
              <Database className="w-8 h-8 text-blue-600" />
              <h3 className="text-xl font-bold">1. Virtual Machines (VMs)</h3>
            </div>
            <p className="text-gray-700">Your own computer in the cloud! Run Windows, Linux, or any operating system.</p>
            <p className="text-sm text-gray-600 mt-2">💡 Example: Run a website without buying physical servers</p>
          </div>

          <div className="bg-green-100 p-5 rounded-lg border-l-4 border-green-600">
            <div className="flex items-center gap-3 mb-2">
              <Database className="w-8 h-8 text-green-600" />
              <h3 className="text-xl font-bold">2. Storage Accounts</h3>
            </div>
            <p className="text-gray-700">Like Dropbox, but for businesses! Store files, images, videos, and more.</p>
            <p className="text-sm text-gray-600 mt-2">💡 Example: Store millions of customer photos safely</p>
          </div>

          <div className="bg-purple-100 p-5 rounded-lg border-l-4 border-purple-600">
            <div className="flex items-center gap-3 mb-2">
              <Brain className="w-8 h-8 text-purple-600" />
              <h3 className="text-xl font-bold">3. Azure AI Services</h3>
            </div>
            <p className="text-gray-700">Add artificial intelligence to your apps - vision, speech, language understanding!</p>
            <p className="text-sm text-gray-600 mt-2">💡 Example: Create a chatbot or image recognition app</p>
          </div>

          <div className="bg-orange-100 p-5 rounded-lg border-l-4 border-orange-600">
            <div className="flex items-center gap-3 mb-2">
              <Zap className="w-8 h-8 text-orange-600" />
              <h3 className="text-xl font-bold">4. Azure Functions</h3>
            </div>
            <p className="text-gray-700">Run code without managing servers - serverless computing!</p>
            <p className="text-sm text-gray-600 mt-2">💡 Example: Automatically resize photos when uploaded</p>
          </div>
        </div>
      )
    },

    {
      type: 'content',
      session: 1,
      title: 'Real-World Example: Building a Social Media App 📱',
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-pink-400 to-purple-500 text-white p-6 rounded-lg">
            <h3 className="text-2xl font-bold mb-3">Let's Build "PhotoShare" - Like Instagram!</h3>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-4 bg-white p-4 rounded-lg shadow-md border-l-4 border-blue-500">
              <div className="bg-blue-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">1</div>
              <div>
                <h4 className="font-bold text-lg">Azure App Service</h4>
                <p className="text-gray-600">Host your website and mobile app backend</p>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white p-4 rounded-lg shadow-md border-l-4 border-green-500">
              <div className="bg-green-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">2</div>
              <div>
                <h4 className="font-bold text-lg">Azure Storage</h4>
                <p className="text-gray-600">Store millions of user photos and videos</p>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white p-4 rounded-lg shadow-md border-l-4 border-purple-500">
              <div className="bg-purple-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">3</div>
              <div>
                <h4 className="font-bold text-lg">Azure AI Vision</h4>
                <p className="text-gray-600">Automatically detect inappropriate content in photos</p>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white p-4 rounded-lg shadow-md border-l-4 border-orange-500">
              <div className="bg-orange-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">4</div>
              <div>
                <h4 className="font-bold text-lg">Azure SQL Database</h4>
                <p className="text-gray-600">Store user profiles, comments, and likes</p>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white p-4 rounded-lg shadow-md border-l-4 border-red-500">
              <div className="bg-red-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">5</div>
              <div>
                <h4 className="font-bold text-lg">Azure CDN</h4>
                <p className="text-gray-600">Deliver photos super fast to users worldwide</p>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 p-4 rounded-lg border-2 border-yellow-400">
            <p className="text-center text-lg font-semibold">Result: A scalable app that handles millions of users! 🎉</p>
          </div>
        </div>
      )
    },

    // Quiz Slide
    {
      type: 'quiz',
      session: 1,
      title: 'Quick Quiz - Test Your Knowledge! 🎮',
      questions: [
        {
          id: 1,
          question: 'What is the main benefit of using Azure Cloud?',
          options: [
            'You need to buy expensive servers',
            'You pay only for what you use',
            'You can only work from the office',
            'It\'s more expensive than traditional servers'
          ],
          correct: 1
        },
        {
          id: 2,
          question: 'Which Azure service would you use to store files and images?',
          options: [
            'Azure Virtual Machines',
            'Azure Functions',
            'Azure Storage',
            'Azure AI'
          ],
          correct: 2
        },
        {
          id: 3,
          question: 'What can Azure AI Services help you build?',
          options: [
            'Physical computers',
            'Chatbots and image recognition',
            'Office furniture',
            'Paper documents'
          ],
          correct: 1
        }
      ]
    },

    // Session 2 - Case Study Introduction
    {
      type: 'content',
      session: 2,
      title: 'Session 2: Real-World Challenge! 💼',
      content: (
        <div className="text-center space-y-8">
          <div className="flex justify-center">
            <Lightbulb className="w-32 h-32 text-yellow-500 animate-pulse" />
          </div>
          <h2 className="text-4xl font-bold text-purple-600">Time to Solve a Real Problem!</h2>
          <p className="text-xl text-gray-700">Let's put on our solution architect hats 🎩</p>
          <div className="bg-blue-100 p-6 rounded-lg border-2 border-blue-400">
            <p className="text-lg font-semibold">Get ready to identify problems and propose Azure solutions!</p>
          </div>
        </div>
      )
    },

    {
      type: 'case-study',
      session: 2,
      title: 'Case Study: GameZone Online Store 🎮',
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white p-6 rounded-lg">
            <h3 className="text-2xl font-bold mb-3">The Scenario</h3>
            <p className="text-lg">GameZone is a growing online video game store with serious challenges...</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-red-50 p-5 rounded-lg border-2 border-red-300">
              <Target className="w-8 h-8 text-red-600 mb-2" />
              <h4 className="font-bold text-lg mb-2">Problem 1: Website Crashes</h4>
              <p className="text-sm">During new game launches, their website crashes because too many people visit at once. They lose thousands in sales!</p>
            </div>

            <div className="bg-orange-50 p-5 rounded-lg border-2 border-orange-300">
              <Users className="w-8 h-8 text-orange-600 mb-2" />
              <h4 className="font-bold text-lg mb-2">Problem 2: Slow for Global Users</h4>
              <p className="text-sm">Customers in Asia and Europe complain the website is very slow. All their servers are only in the US!</p>
            </div>

            <div className="bg-yellow-50 p-5 rounded-lg border-2 border-yellow-300">
              <Lock className="w-8 h-8 text-yellow-600 mb-2" />
              <h4 className="font-bold text-lg mb-2">Problem 3: Data Security Concerns</h4>
              <p className="text-sm">They store customer payment information, but they're worried about hackers and data breaches.</p>
            </div>

            <div className="bg-purple-50 p-5 rounded-lg border-2 border-purple-300">
              <Brain className="w-8 h-8 text-purple-600 mb-2" />
              <h4 className="font-bold text-lg mb-2">Problem 4: No Game Recommendations</h4>
              <p className="text-sm">They want to recommend games to customers based on their preferences, but don't have the technology.</p>
            </div>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg border-2 border-blue-400">
            <h4 className="font-bold text-xl mb-3 text-blue-800">Current Setup (Not Azure):</h4>
            <ul className="space-y-2 text-gray-700">
              <li>• 5 physical servers in a single US data center</li>
              <li>• Basic security with firewalls</li>
              <li>• Manual server management (takes days to add capacity)</li>
              <li>• No AI or machine learning capabilities</li>
              <li>• Fixed capacity - can't handle traffic spikes</li>
            </ul>
          </div>
        </div>
      )
    },

    {
      type: 'case-discussion',
      session: 2,
      title: 'Your Turn: Propose Azure Solutions! 💡',
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 rounded-lg">
            <h3 className="text-2xl font-bold mb-3">Think Like a Cloud Architect!</h3>
            <p className="text-lg">Which Azure services would solve each problem?</p>
          </div>

          <div className="space-y-4">
            <div className="bg-white p-5 rounded-lg shadow-lg border-l-4 border-blue-500">
              <h4 className="font-bold text-lg mb-3">Hints to Get You Started:</h4>
              <div className="space-y-2 text-gray-700">
                <p>🤔 For crashes during high traffic - think about AUTO-SCALING</p>
                <p>🌍 For slow global performance - think about CONTENT DELIVERY</p>
                <p>🔒 For security - think about built-in SECURITY FEATURES</p>
                <p>🤖 For recommendations - think about AI and MACHINE LEARNING</p>
              </div>
            </div>

            <div className="bg-green-50 p-5 rounded-lg border-2 border-green-400">
              <h4 className="font-bold text-lg mb-3 text-green-800">Available Azure Tools:</h4>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-white p-3 rounded">• Azure App Service</div>
                <div className="bg-white p-3 rounded">• Azure CDN</div>
                <div className="bg-white p-3 rounded">• Azure SQL Database</div>
                <div className="bg-white p-3 rounded">• Azure Machine Learning</div>
                <div className="bg-white p-3 rounded">• Azure Security Center</div>
                <div className="bg-white p-3 rounded">• Azure Storage</div>
                <div className="bg-white p-3 rounded">• Azure Key Vault</div>
                <div className="bg-white p-3 rounded">• Azure Load Balancer</div>
              </div>
            </div>

            <textarea
              value={caseStudyAnswer}
              onChange={(e) => setCaseStudyAnswer(e.target.value)}
              placeholder="Type your solution here! Which Azure services would you use for each problem? Explain your reasoning..."
              className="w-full h-40 p-4 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
            />

            <button
              onClick={() => {
                if (caseStudyAnswer.length > 50) {
                  setScore(score + 20);
                  setShowCaseResults(true);
                } else {
                  alert('Please provide a more detailed solution!');
                }
              }}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-lg font-bold text-lg hover:from-purple-600 hover:to-pink-600 transition"
            >
              Submit Your Solution 🚀
            </button>
          </div>
        </div>
      )
    },

    {
      type: 'case-solution',
      session: 2,
      title: 'Recommended Azure Solution 🎯',
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-6 rounded-lg">
            <h3 className="text-2xl font-bold mb-3">Here's How Azure Solves GameZone's Problems!</h3>
          </div>

          <div className="space-y-4">
            <div className="bg-blue-50 p-5 rounded-lg border-l-4 border-blue-600">
              <div className="flex items-center gap-3 mb-3">
                <Zap className="w-8 h-8 text-blue-600" />
                <h4 className="font-bold text-xl">Solution 1: Auto-Scaling with Azure App Service</h4>
              </div>
              <p className="text-gray-700 mb-2"><strong>Problem:</strong> Website crashes during traffic spikes</p>
              <p className="text-gray-700 mb-2"><strong>Solution:</strong> Azure App Service with auto-scaling automatically adds more servers when traffic increases and reduces them when it's quiet.</p>
              <p className="text-green-700 font-semibold">✅ Result: No more crashes, pay only for what you use!</p>
            </div>

            <div className="bg-green-50 p-5 rounded-lg border-l-4 border-green-600">
              <div className="flex items-center gap-3 mb-3">
                <Cloud className="w-8 h-8 text-green-600" />
                <h4 className="font-bold text-xl">Solution 2: Azure CDN (Content Delivery Network)</h4>
              </div>
              <p className="text-gray-700 mb-2"><strong>Problem:</strong> Slow for international users</p>
              <p className="text-gray-700 mb-2"><strong>Solution:</strong> Azure CDN caches website content in data centers around the world. Users get content from the nearest location.</p>
              <p className="text-green-700 font-semibold">✅ Result: Fast loading times globally!</p>
            </div>

            <div className="bg-purple-50 p-5 rounded-lg border-l-4 border-purple-600">
              <div className="flex items-center gap-3 mb-3">
                <Lock className="w-8 h-8 text-purple-600" />
                <h4 className="font-bold text-xl">Solution 3: Azure Security Center + Key Vault</h4>
              </div>
              <p className="text-gray-700 mb-2"><strong>Problem:</strong> Security concerns about customer data</p>
              <p className="text-gray-700 mb-2"><strong>Solution:</strong> Azure Security Center monitors threats 24/7. Azure Key Vault encrypts and stores payment information securely.</p>
              <p className="text-green-700 font-semibold">✅ Result: Bank-level security with compliance certifications!</p>
            </div>

            <div className="bg-orange-50 p-5 rounded-lg border-l-4 border-orange-600">
              <div className="flex items-center gap-3 mb-3">
                <Brain className="w-8 h-8 text-orange-600" />
                <h4 className="font-bold text-xl">Solution 4: Azure Machine Learning</h4>
              </div>
              <p className="text-gray-700 mb-2"><strong>Problem:</strong> No personalized game recommendations</p>
              <p className="text-gray-700 mb-2"><strong>Solution:</strong> Azure Machine Learning analyzes purchase history and suggests games customers will love.</p>
              <p className="text-green-700 font-semibold">✅ Result: Increased sales and happy customers!</p>
            </div>
          </div>

          <div className="bg-yellow-100 p-6 rounded-lg border-2 border-yellow-400 text-center">
            <Trophy className="w-12 h-12 text-yellow-600 mx-auto mb-3" />
            <h4 className="font-bold text-2xl mb-2">Total Impact</h4>
            <p className="text-lg">99.9% uptime • 60% faster globally • 100% secure • 35% increase in sales</p>
          </div>
        </div>
      )
    },

    // Final Slide
    {
      type: 'final',
      title: 'Congratulations! 🎉',
      content: (
        <div className="text-center space-y-8">
          <div className="flex justify-center">
            <Trophy className="w-32 h-32 text-yellow-500 animate-bounce" />
          </div>
          <h2 className="text-4xl font-bold text-purple-600">You're Now an Azure Explorer!</h2>
          
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-8 rounded-lg">
            <h3 className="text-3xl font-bold mb-4">Your Score: {score} Points! ⭐</h3>
            <p className="text-xl">Great job learning about Azure Cloud!</p>
          </div>

          <div className="bg-green-50 p-6 rounded-lg border-2 border-green-400">
            <h4 className="font-bold text-2xl mb-4 text-green-800">What You Learned Today:</h4>
            <div className="text-left space-y-2 text-lg">
              <p>✅ What Azure Cloud is and why it's awesome</p>
              <p>✅ Core Azure services (VMs, Storage, AI, Functions)</p>
              <p>✅ How to build real applications with Azure</p>
              <p>✅ How to solve real business problems using cloud technology</p>
            </div>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg border-2 border-blue-400">
            <h4 className="font-bold text-xl mb-3">Next Steps:</h4>
            <p className="text-lg mb-3">Want to learn more?</p>
            <ul className="text-left space-y-2">
              <li>🌐 Visit: Microsoft Learn (learn.microsoft.com)</li>
              <li>🎓 Try: Azure Free Account ($200 credit!)</li>
              <li>📚 Explore: Azure Certifications (AZ-900 for beginners)</li>
            </ul>
          </div>

          <p className="text-2xl font-bold text-gray-700">Thank you for participating! 🚀</p>
        </div>
      )
    }
  ];

  const handleQuizAnswer = (questionId, selectedOption) => {
    setQuizAnswers({...quizAnswers, [questionId]: selectedOption});
  };

  const submitQuiz = () => {
    const currentQuiz = slides[currentSlide].questions;
    let points = 0;
    currentQuiz.forEach(q => {
      if (quizAnswers[q.id] === q.correct) {
        points += 10;
      }
    });
    setScore(score + points);
    setShowQuizResults(true);
  };

  const nextSlide = () => {
    setShowQuizResults(false);
    setShowCaseResults(false);
    setQuizAnswers({});
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    setShowQuizResults(false);
    setShowCaseResults(false);
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const slide = slides[currentSlide];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-blue-600">Azure Cloud Career Fair</h1>
              <p className="text-gray-600">Interactive Learning Experience</p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2 bg-yellow-100 px-4 py-2 rounded-full">
                <Star className="w-6 h-6 text-yellow-600" />
                <span className="text-2xl font-bold text-yellow-700">{score}</span>
              </div>
              <p className="text-sm text-gray-600 mt-1">Points</p>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-gray-600">Progress</span>
            <span className="text-sm font-semibold text-gray-600">{currentSlide + 1} / {slides.length}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-300"
              style={{width: `${((currentSlide + 1) / slides.length) * 100}%`}}
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6 min-h-[500px]">
          <h2 className="text-3xl font-bold mb-6 text-gray-800">{slide.title}</h2>
          
          {slide.type === 'quiz' && !showQuizResults ? (
            <div className="space-y-6">
              {slide.questions.map((q, idx) => (
                <div key={q.id} className="bg-gray-50 p-6 rounded-lg border-2 border-gray-200">
                  <h3 className="font-bold text-lg mb-4">Question {idx + 1}: {q.question}</h3>
                  <div className="space-y-3">
                    {q.options.map((option, optIdx) => (
                      <button
                        key={optIdx}
                        onClick={() => handleQuizAnswer(q.id, optIdx)}
                        className={`w-full text-left p-4 rounded-lg border-2 transition ${
                          quizAnswers[q.id] === optIdx
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-300 hover:border-blue-300'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <button
                onClick={submitQuiz}
                disabled={Object.keys(quizAnswers).length !== slide.questions.length}
                className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white py-4 rounded-lg font-bold text-lg hover:from-green-600 hover:to-blue-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Submit Quiz 🎯
              </button>
            </div>
          ) : slide.type === 'quiz' && showQuizResults ? (
            <div className="space-y-6">
              <div className="bg-green-100 p-6 rounded-lg border-2 border-green-400">
                <h3 className="text-2xl font-bold text-green-800 mb-4">Quiz Results!</h3>
                {slide.questions.map((q, idx) => (
                  <div key={q.id} className="mb-4 p-4 bg-white rounded-lg">
                    <p className="font-semibold mb-2">Question {idx + 1}: {q.question}</p>
                    <p className={quizAnswers[q.id] === q.correct ? 'text-green-600 font-bold' : 'text-red-600'}>
                      {quizAnswers[q.id] === q.correct ? '✅ Correct!' : '❌ Incorrect'}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">Correct answer: {q.options[q.correct]}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div>{slide.content}</div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="bg-gray-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-gray-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ← Previous
          </button>
          
          <div className="text-center">
            <p className="text-sm text-gray-600">
              {slide.session && `Session ${slide.session}`}
            </p>
          </div>

          <button
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className="bg-blue-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-600 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            Next <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AzurePresentation;