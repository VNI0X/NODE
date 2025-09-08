import React from 'react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white">
      <header className="max-w-6xl mx-auto px-6 py-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-pink-500 flex items-center justify-center text-xl font-bold">S</div>
          <div>
            <h1 className="text-xl font-semibold">Shyam Vibe</h1>
            <p className="text-sm text-gray-300">Telegram Music Bot • Online Streaming</p>
          </div>
        </div>
        <nav className="flex items-center gap-4">
          <a className="text-gray-300 hover:text-white" href="#features">Features</a>
          <a className="text-gray-300 hover:text-white" href="#how">How it works</a>
          <a className="bg-pink-600 hover:bg-pink-700 px-4 py-2 rounded-lg" href="#get">Get Bot</a>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-4xl font-extrabold leading-tight">Play music in your Telegram groups and voice chats — instantly</h2>
            <p className="mt-4 text-gray-300">Supports YouTube, Spotify, JioSaavn, Apple Music and Telegram files. Queue, playlists, inline search and admin controls.</p>

            <div className="mt-6 flex gap-3">
              <a href="#get" className="px-5 py-3 bg-pink-600 rounded-lg font-semibold shadow-lg">Add to Telegram</a>
              <a href="#demo" className="px-5 py-3 border border-gray-700 rounded-lg">Open Demo</a>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 text-sm text-gray-300">
              <div className="p-4 bg-gray-800 rounded-lg">
                <div className="font-semibold">Low latency</div>
                <div className="text-xs mt-1">Fast responses & reliable streaming</div>
              </div>
              <div className="p-4 bg-gray-800 rounded-lg">
                <div className="font-semibold">Multi-source</div>
                <div className="text-xs mt-1">YouTube, Spotify, Telegram files & more</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-black/40 to-white/5 p-6 rounded-2xl border border-gray-800">
            <div className="rounded-lg overflow-hidden">
              <img src="/music-placeholder.jpg" alt="music" className="w-full h-64 object-cover" />
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">Now playing</div>
                  <div className="text-sm text-gray-300">Kanha — Classic Mix</div>
                </div>
                <div className="text-sm text-gray-400">3:45</div>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <button className="px-3 py-2 bg-gray-700 rounded">⏮</button>
                <button className="px-4 py-2 bg-pink-600 rounded">⏯ Play</button>
                <button className="px-3 py-2 bg-gray-700 rounded">⏭</button>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="mt-16">
          <h3 className="text-2xl font-bold">Features</h3>
          <div className="mt-6 grid md:grid-cols-3 gap-4">
            {[
              ["Queue & Playlists", "Create persistent playlists and reorder queue"],
              ["Inline Search", "Search and play without leaving Telegram"],
              ["Admin Tools", "Auth, logging, cleanup & moderators"],
              ["Multi-source", "YouTube, Spotify, JioSaavn, Apple Music"],
              ["Audio Formats", "Automatic transcoding with FFmpeg"],
              ["Low-latency", "Fast responses & stable streaming"],
            ].map((f, i) => (
              <div key={i} className="p-4 bg-gray-800 rounded-lg">
                <div className="font-semibold">{f[0]}</div>
                <div className="text-sm text-gray-300 mt-2">{f[1]}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="how" className="mt-16 bg-gray-900 p-6 rounded-lg border border-gray-800">
          <h3 className="text-2xl font-bold">How it works (high level)</h3>
          <ol className="mt-4 list-decimal list-inside text-gray-300 space-y-2">
            <li>Bot receives /play command or inline query.</li>
            <li>Server fetches audio (yt-dlp / APIs), converts via FFmpeg to required codec.</li>
            <li>Bot joins group voice chat and streams encoded audio in real time.</li>
            <li>Queue and playlist state kept in DB (SQLite / Redis /PostgreSQL).</li>
            <li>Admin commands control access and logs.</li>
          </ol>
        </section>

        <section id="get" className="mt-12 grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h3 className="text-xl font-bold">Get the bot</h3>
            <p className="mt-2 text-gray-300">Click below to add the bot to your Telegram and follow the setup guide.</p>

            <div className="mt-4 flex gap-3">
              <a href="https://t.me/SHYAMVIBEBOT" className="px-5 py-3 bg-pink-600 rounded-lg">Add to Telegram</a>
              <a href="#" className="px-5 py-3 border rounded-lg">Setup Guide</a>
            </div>
          </div>

          <div className="p-4 bg-gray-800 rounded-lg">
            <div className="font-semibold">Deploy yourself</div>
            <div className="text-sm text-gray-300 mt-2">Use a VPS or Docker container. You will need:</div>
            <ul className="text-gray-300 mt-2 list-disc list-inside text-sm">
              <li>Python/Node.js code (bot + streamer)</li>
              <li>FFmpeg, yt-dlp</li>
              <li>Database (Redis/Postgres)</li>
              <li>Persistent runtime (VPS, Docker)</li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-800 mt-12 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-4 items-center">
          <div className="text-sm text-gray-400">© Shyam Vibe — Bot made by @VNI0X</div>
          <div className="flex gap-3">
            <a href="#" className="text-gray-300 hover:text-white">Privacy</a>
            <a href="#" className="text-gray-300 hover:text-white">Terms</a>
            <a href="#" className="text-gray-300 hover:text-white">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
