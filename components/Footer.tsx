import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-zinc-800 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10">
          
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center text-3xl font-bold">
                A
              </div>
              <div>
                <span className="text-3xl font-semibold tracking-tighter">Agnexis</span>
              </div>
            </div>
            
            <p className="text-zinc-400 max-w-md">
              Engineering intelligent digital ecosystems where AI, cloud, and software converge to create scalable, secure, and transformative business solutions.
            </p>

            <p className="text-sm text-zinc-500 mt-6">
              Intelligence. Engineered for Scale.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Company</h4>
            <div className="flex flex-col gap-3 text-zinc-400">
              <Link href="/about" className="hover:text-white transition">About Us</Link>
              <Link href="/how-we-work" className="hover:text-white transition">How We Work</Link>
              <Link href="/why-agnexis" className="hover:text-white transition">Why Agnexis</Link>
              <Link href="/contact" className="hover:text-white transition">Contact</Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Services</h4>
            <div className="flex flex-col gap-3 text-zinc-400">
              <Link href="/services" className="hover:text-white transition">AI & Automation</Link>
              <Link href="/services" className="hover:text-white transition">Cloud Engineering</Link>
              <Link href="/services" className="hover:text-white transition">Software Development</Link>
              <Link href="/services" className="hover:text-white transition">Digital Transformation</Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-zinc-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-zinc-500">
          <div>
            © {new Date().getFullYear()} Agnexis. All rights reserved.
          </div>
          
          <div className="flex gap-8">
            <Link href="#" className="hover:text-zinc-300 transition">Privacy Policy</Link>
            <Link href="#" className="hover:text-zinc-300 transition">Terms of Service</Link>
          </div>

          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition">LinkedIn</a>
            <a href="#" className="hover:text-white transition">Twitter</a>
            <a href="#" className="hover:text-white transition">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  );
}