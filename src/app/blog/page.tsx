import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: '3 Patti Ludo Blog - Guides, Tips & Tutorials 2026',
  description: '3 Patti Ludo blog: legitimacy guide, account & login, bonuses & VIP, referral program, winning tips, and Pakistan safety notes.',
  keywords: [
    '3 Patti Ludo blog',
    '3 Patti Ludo guide',
    '3 Patti Ludo tips',
    '3 Patti Ludo bonuses',
    '3 Patti Ludo safe',
    '3 Patti Ludo Pakistan 2026'
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: "https://3pattiludogame.com.pk/blog",
  },
};

export default function Blog() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-8 text-accent">3 Patti Ludo Blog</h1>
      <p className="text-gray-300 mb-8 text-lg">Guides that help Pakistani players install, play, and cash out on 3 Patti Ludo with fewer surprises.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="bg-secondary px-8 py-8 rounded-lg hover:shadow-lg transition-all border-2 border-[#FFA500]">
          <div className="inline-block bg-[#FFA500] text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
            ⭐ FEATURED
          </div>
          <h2 className="text-2xl font-bold mb-4 text-white">Is 3 Patti Ludo Real or Fake to Earn Money?</h2>
          <p className="text-gray-300 mb-4">How to tell a real APK from a clone, how JazzCash and EasyPaisa payouts work, and what to check before you deposit.</p>
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
            <span>📅 January 2026</span>
            <span>•</span>
            <span>7 min read</span>
          </div>
          <Link href="/blog/is-3-patti-ludo-real-or-fake" className="text-accent hover:underline font-semibold">
            Read More →
          </Link>
        </div>

        <div className="bg-secondary px-8 py-8 rounded-lg hover:shadow-lg transition-all border-2 border-gray-700 hover:border-accent">
          <h2 className="text-2xl font-bold mb-4 text-white">How to Create a 3 Patti Ludo Account and Login</h2>
          <p className="text-gray-300 mb-4">Register with a mobile number, bind email, and log in so your balance and bonuses stay on one account.</p>
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
            <span>📅 January 2026</span>
            <span>•</span>
            <span>5 min read</span>
          </div>
          <Link href="/blog/create-3-patti-ludo-account-and-login" className="text-accent hover:underline font-semibold">
            Read More →
          </Link>
        </div>
        
        <div className="bg-secondary px-8 py-8 rounded-lg hover:shadow-lg transition-all border-2 border-gray-700 hover:border-accent">
          <h2 className="text-2xl font-bold mb-4 text-white">Tips to Win Big in 3 Patti Ludo</h2>
          <p className="text-gray-300 mb-4">Practical table habits for Teen Patti, Rummy, and other modes without promising guaranteed wins.</p>
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
            <span>📅 January 2026</span>
            <span>•</span>
            <span>6 min read</span>
          </div>
          <Link href="/blog/tips-to-win-big-in-3-patti-ludo" className="text-accent hover:underline font-semibold">
            Read More →
          </Link>
        </div>

        <div className="bg-secondary px-8 py-8 rounded-lg hover:shadow-lg transition-all border-2 border-gray-700 hover:border-accent">
          <h2 className="text-2xl font-bold mb-4 text-white">3 Patti Ludo Bonuses: Welcome, Rebate, and VIP</h2>
          <p className="text-gray-300 mb-4">How welcome bonus, recharge rebate, and VIP levels actually work so you do not miss rewards sitting in Promotions.</p>
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
            <span>📅 January 2026</span>
            <span>•</span>
            <span>16 min read</span>
          </div>
          <Link href="/blog/3-patti-ludo-bonuses-vip-guide" className="text-accent hover:underline font-semibold">
            Read More →
          </Link>
        </div>

        <div className="bg-secondary px-8 py-8 rounded-lg hover:shadow-lg transition-all border-2 border-gray-700 hover:border-accent">
          <h2 className="text-2xl font-bold mb-4 text-white">Is 3 Patti Ludo Safe and Legal in Pakistan?</h2>
          <p className="text-gray-300 mb-4">Risks, wallet safety, and how to play more carefully if you still choose to use a real-money card app.</p>
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
            <span>📅 January 2026</span>
            <span>•</span>
            <span>14 min read</span>
          </div>
          <Link href="/blog/is-3-patti-ludo-safe-legal-pakistan" className="text-accent hover:underline font-semibold">
            Read More →
          </Link>
        </div>

        <div className="bg-secondary px-8 py-8 rounded-lg hover:shadow-lg transition-all border-2 border-gray-700 hover:border-accent">
          <h2 className="text-2xl font-bold mb-4 text-white">3 Patti Ludo Referral Program</h2>
          <p className="text-gray-300 mb-4">How invite codes work, when rewards credit, and how to avoid fake “double coin” referral links.</p>
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
            <span>📅 March 2026</span>
            <span>•</span>
            <span>12 min read</span>
          </div>
          <Link href="/blog/3-patti-ludo-referral-program" className="text-accent hover:underline font-semibold">
            Read More →
          </Link>
        </div>
      </div>
    </div>
  );
}
