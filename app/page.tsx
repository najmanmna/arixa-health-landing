export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0B1120] text-white p-4">
      {/* Subtle Gradient Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
         <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[100px]" />
         <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="z-10 text-center space-y-6">
        {/* Brand Name */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          AriXa Health.
        </h1>
        
        <div className="h-px w-24 bg-gray-700 mx-auto" />

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-gray-400 font-light tracking-wide uppercase">
          Healthcare Governance Infrastructure for Modern Clinics
        </p>

        {/* Status */}
        <div className="pt-8">
           <span className="inline-block px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300">
              Platform Launching Soon
           </span>
        </div>
        
        {/* Contact (Optional) */}
        <p className="pt-12 text-sm text-gray-600">
          Enquiries: <a href="mailto:admin@arixahealth.com" className="hover:text-white transition-colors">admin@arixahealth.com</a>
        </p>
      </div>
    </main>
  );
}