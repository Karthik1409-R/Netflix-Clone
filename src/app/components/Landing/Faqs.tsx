'use client'
import React, { useState } from 'react'

export default function Faqs() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  const faqs = [  
    {
      question: "What is Netflix?",
      answer: "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies and documentaries on thousands of internet-connected devices. You can watch as much as you want, whenever you want – all for one low monthly price. There's always something new to discover and new TV shows and movies are added every week!"
    },
    {
      question: "How much does Netflix cost?",
      answer: "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from ₹149 to ₹649 a month. No extra costs, no contracts."
    },
    {
      question: "Where can I watch?",
      answer: "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles."
    },
    {
      question: "How do I cancel?",
      answer: "Netflix is flexible. There are no pesky contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime."
    },
    {
      question: "What can I watch on Netflix?",
      answer: "Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want."
    },
    {
      question: "Is Netflix good for kids?",
      answer: "The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and movies in their own space. Kids profiles come with PIN-protected parental controls that let you restrict the maturity rating of content kids can watch and block specific titles you don't want kids to see."
    }
  ]

  return (
    <>
      <section className="bg-black text-white px-6 py-12 md:px-8 md:py-16 lg:px-[80px] xl:px-[148px]">
        <div className="">
          <div className="mb-4">
            <h2 className="text-[18px] lg:text-[24px] font-semibold">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-2">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-800 last:border-b-0">
                <div 
                  className="bg-gray-800 p-6 flex justify-between items-center cursor-pointer hover:bg-gray-700 transition-colors duration-200"
                  onClick={() => toggleFaq(index)}
                >
                  <h3 className="md:text-xl lg:text-2xl font-medium pr-4">{faq.question}</h3>
                  
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    viewBox="0 0 24 24"
                    className={`w-6 h-6 md:w-8 md:h-8 flex-shrink-0 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-45' : 'rotate-0'
                    }`}
                  >
                    <path 
                      fill="#fff" 
                      d="M5 13v-1h6V6h1v6h6v1h-6v6h-1v-6z"
                    />
                  </svg>
                </div>
                
                <div 
                  className={`bg-gray-800 overflow-hidden transition-all duration-300 ease-in-out ${
                    openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="p-6 pt-6 md:p-8 border-t border-gray-700">
                    <p className="md:text-xl leading-relaxed text-gray-300">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Email Signup Section */}
          <div className="text-center mt-12">
            <p className="mb-4">
              Ready to watch? Enter your email to create or restart your membership.
            </p>
            <form className="flex flex-col md:flex-row gap-4 justify-center items-center">
              <input 
                name="email"
                type="email"
                required
                placeholder="Email address"
                className="w-full md:w-auto md:flex-1 md:max-w-md lg:max-w-lg xl:max-w-xl 2xl:w-[561px] px-4 py-3 bg-black bg-opacity-50 border border-gray-500 rounded text-white placeholder-gray-400"
              />
              <button type="submit" className="w-full md:w-auto bg-red-600 hover:bg-red-700 px-6 py-3 rounded text-white font-semibold transition-colors duration-200 cursor-pointer">
                Get Started
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}