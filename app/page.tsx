export default function ClosedPage() {
  return (
    <div className="min-h-screen bg-[#f8f2e4] flex items-center justify-center p-6">
      {/* Decorative corners */}
      <div className="fixed top-4 left-4 w-10 h-10 border-t-2 border-l-2 border-[#a07830] opacity-60 rounded-tl" />
      <div className="fixed top-4 right-4 w-10 h-10 border-t-2 border-r-2 border-[#a07830] opacity-60 rounded-tr" />
      <div className="fixed bottom-4 left-4 w-10 h-10 border-b-2 border-l-2 border-[#a07830] opacity-60 rounded-bl" />
      <div className="fixed bottom-4 right-4 w-10 h-10 border-b-2 border-r-2 border-[#a07830] opacity-60 rounded-br" />

      <div className="text-center max-w-md">
        <div className="flex justify-center items-center gap-6 mb-6">
          <span className="text-3xl">🪔</span>
          <span className="text-4xl">🕌</span>
          <span className="text-3xl">🪔</span>
        </div>

        <div className="w-16 h-px bg-[#c9a055] mx-auto mb-6 opacity-60" />

        <h1 className="text-3xl font-bold text-[#3d2400] mb-3" style={{ fontFamily: 'Georgia, serif' }}>
          RSVP Ditutup
        </h1>

        <p className="text-[#7a5a20] text-lg mb-2">
          Terima kasih atas minat anda.
        </p>
        <p className="text-[#9a7840] text-base mb-8">
          Pendaftaran RSVP telah ditutup.
        </p>

        <div className="w-16 h-px bg-[#c9a055] mx-auto mb-8 opacity-60" />

        <p className="text-[#7a5a20] font-semibold" style={{ fontFamily: 'Georgia, serif' }}>
          Selamat Hari Raya Aidilfitri
        </p>
        <p className="text-[#a07830] text-sm mt-1 italic">
          Maaf Zahir &amp; Batin
        </p>
      </div>
    </div>
  );
}
