export default function Footer() {
  return (
    <footer className="w-full bg-green-600 text-white p-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        {/* Google Maps*/}
        <div className="flex justify-center md:justify-start">
          <iframe
            id="mapaCongresso"
            className="dark:grayscale"
            width="100%"
            height="235"
            style={{ border: 0 }}
            title="Mapa do local do congresso"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3676.347610553659!2d-43.23324092465915!3d-22.863614036329547!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x997f5f2b6f2dad%3A0xf82bee78b9ed784c!2zRnVuZGHDp8OjbyBDb3BwZXRlYw!5e0!3m2!1spt-BR!2sbr!4v1684415760315!5m2!1spt-BR!2sbr"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        <div className="flex flex-col items-center space-y-2">
          <a href="https://example.com/about" className="hover:underline">
            Sobre TEST
          </a>
          <a href="https://example.com/services" className="hover:underline">
            Serviços
          </a>
          <a href="https://example.com/contact" className="hover:underline">
            Contato
          </a>
          <a href="https://example.com/blog" className="hover:underline">
            Blog
          </a>
        </div>

        {/* Empty column to maintain grid balance */}
        <div className="hidden md:flex"></div>
      </div>

      {/* Copyright Notice */}
      <div className="mt-8 text-center text-sm">
        &copy; {new Date().getFullYear()} TEST - All rights reserved.
      </div>
    </footer>
  );
}
