export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-12 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            KiCad Configs
          </h1>
          <p className="text-xl text-gray-600">
            Discover and install KiCad configurations easily
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Placeholder cards - will be replaced with actual configs */}
          {[
            { title: 'Design Rules', desc: 'PCB design rules for manufacturers', icon: '⚙️' },
            { title: 'Templates', desc: 'Project templates to get started', icon: '📦' },
            { title: 'Libraries', desc: 'Symbols and footprints', icon: '📚' },
            { title: 'Settings', desc: 'Global KiCad settings', icon: '🔧' },
            { title: 'Scripts', desc: 'Python automation scripts', icon: '🐍' },
            { title: 'More Coming Soon', desc: 'Stay tuned for more configs', icon: '🚀' },
          ].map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl mb-4">{card.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{card.title}</h3>
              <p className="text-gray-600">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
