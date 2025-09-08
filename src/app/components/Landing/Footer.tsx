import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-black text-neutral-400 text-sm px-6 py-6 md:px-8 lg:px-[80px] xl:px-[148px]">
      <div className="flex flex-col">
        {/* Support Info */}
        <p className="mb-10">Questions? Call <span className="underline cursor-pointer">000-800-919-1743</span></p>

        {/* Links Grid */}
        <div className="grid md:grid-cols-4 gap-4 mb-10">
          {[
            "FAQ", "Help Centre", "Account", "Media Centre",
            "Investor Relations", "Jobs", "Ways to Watch", "Terms of Use",
            "Privacy", "Cookie Preferences", "Corporate Information", "Contact Us",
            "Speed Test", "Legal Notices", "Only on Netflix"
          ].map((link, index) => (
            <a href="#" key={index} className="hover:underline">
              {link}
            </a>
          ))}
        </div>

        {/* Language Selector */}
        <div className="mb-10">
          <select className="bg-transparent border border-neutral-500 p-1 rounded">
            <option>English</option>
            <option>हिन्दी</option>
          </select>
        </div>

        {/* Bottom Info */}
        <p className="mb-10">Netflix India</p>
        <p className="text-xs text-neutral-500">
          This page is protected by Google reCAPTCHA to ensure you're not a bot. 
          <a href="#" className="text-blue-500 ml-1 underline">Learn more.</a>
        </p>
      </div>
    </footer>
  );
}
