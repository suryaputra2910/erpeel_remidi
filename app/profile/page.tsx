export default function Home() {
  return (
    <main className="h-screen bg-gradient-to-br from-black via-gray-900 to-cyan-950 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-10">
        
        <div className="flex flex-col md:flex-row items-center gap-10">
          

          <div className="flex-shrink-0">
            <img
              src="foto.jpeg"
              alt="Profile"
              className="w-52 h-52 rounded-3xl object-cover border-4 border-white shadow-lg"
            />
          </div>
          <div className="flex-1">
            <h1 className="text-5xl font-bold text-white mb-2">
              Surya putrahadi yustitia 
            </h1>

            <p className="text-cyan-300 text-lg mb-8">
              Personal Profile Website
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="bg-white/10 rounded-2xl p-4">
                <p className="text-gray-300 text-sm">Umur</p>
                <h2 className="text-white text-xl font-semibold">
                  17
                </h2>
              </div>
              <div className="bg-white/10 rounded-2xl p-4">
                <p className="text-gray-300 text-sm">Sekolah</p>
                <h2 className="text-white text-xl font-semibold">
                  Smk telkom malang
                </h2>
              </div>
              <div className="bg-white/10 rounded-2xl p-4">
                <p className="text-gray-300 text-sm">Kelas</p>
                <h2 className="text-white text-xl font-semibold">
                  XI RPL 5
                </h2>
              </div>
              <div className="bg-white/10 rounded-2xl p-4">
                <p className="text-gray-300 text-sm">Absen</p>
                <h2 className="text-white text-xl font-semibold">
                  32
                </h2>
              </div>
              <div className="bg-white/10 rounded-2xl p-4">
                <p className="text-gray-300 text-sm">Expertise</p>
                <h2 className="text-white text-xl font-semibold">
                  Frontend 
                </h2>
              </div>
              <div className="bg-white/10 rounded-2xl p-4">
                <p className="text-gray-300 text-sm">Asal</p>
                <h2 className="text-white text-xl font-semibold">
                  Malang jatim
                </h2>
              </div>
              <div className="bg-white/10 rounded-2xl p-4 md:col-span-2">
                <p className="text-gray-300 text-sm">No Telp</p>
                <h2 className="text-white text-xl font-semibold">
                  083857642962
                </h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}