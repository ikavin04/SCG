import HorizondalDashed from "@/components/HorizondalDashed";

export default function ContactPage() {
  return (
    <div className="min-h-screen pl-[120px] pr-[40px] pt-[93px] w-full max-w-[1175px]">
      <HorizondalDashed />

      {/* Breadcrumb — 41.5px below the dashed line */}
      <nav className="flex items-center gap-2 text-[18px] text-gray-500 mt-[41.5px] mb-8">
        <a href="/" className="hover:underline text-gray-500">
          Home
        </a>
        <span className="text-gray-400">›</span>
        <span className="text-[#1a1a5e] font-bold">Contact us</span>
      </nav>

      {/* Page Title */}
      <h1 className="text-[36px] font-bold text-[#1a1a5e] mb-8">Our Address</h1>

      {/* City */}
      <h2 className="text-[24px] font-semibold text-[#1a1a5e] mb-5">Coimbatore</h2>

      {/* Contact Details */}
      <div className="flex flex-col gap-4">
        {/* Email */}
        <div className="flex items-center gap-3 text-[18px] text-gray-700">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 text-gray-600 flex-shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.8}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
          <span>studentschoicee@gmail.com</span>
        </div>

        {/* Phone */}
        <div className="flex items-center gap-3 text-[18px] text-gray-700">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 text-gray-600 flex-shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.8}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
            />
          </svg>
          <span>+91 8220542614</span>
        </div>

        {/* Address */}
        <div className="flex items-start gap-3 text-[18px] text-gray-700">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 text-gray-600 flex-shrink-0 mt-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.8}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <div className="leading-7">
            <p>Kishore complex ,</p>
            <p>No .1 first floor , nehru nagar,</p>
            <p>Coimbatore –641014.</p>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="mt-12 mb-[120px] rounded-2xl overflow-hidden w-[1275px] h-[487px] shadow-md">
        <iframe
          title="Kishore Complex, Nehru Nagar, Coimbatore"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.265!2d77.0169!3d11.0168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba857c0b0b5a6e1%3A0x0!2sNehru+Nagar%2C+Coimbatore%2C+Tamil+Nadu+641014!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}