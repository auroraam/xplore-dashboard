"use client";

export default function LoginPage({ onLoginSubmit, onGuestLogin }) {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 font-sans"
          style={{ background: "linear-gradient(135deg, #7C3AED, #A78BFA)" }}>
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-8">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-3">
          <div className="w-20 h-20 mt-3 rounded-xl flex items-center justify-center mb-3">
            <img src="/grafana_icon.svg" alt="" className="brightness-100" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Jelajah xPlore!</h1>
        </div>

        {/* Form: input pertama = email, kedua = password (sesuai handleLoginSubmit) */}
        <form onSubmit={onLoginSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-xs font-medium text-gray-600">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="nama@email.com"
              className="w-full text-sm text-gray-700 bg-white border border-gray-200 rounded-lg px-3 py-2.5 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 transition"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="text-xs font-medium text-gray-600">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              placeholder="••••••••"
              className="w-full text-sm text-gray-700 bg-white border border-gray-200 rounded-lg px-3 py-2.5 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 transition"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold py-2.5 rounded-lg transition-colors shadow-sm"
          >
            Login
          </button>
        </form>

        {/* Pemisah */}
        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-xs text-gray-400">atau</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Masuk sebagai tamu */}
        <button
          type="button"
          onClick={onGuestLogin}
          className="w-full bg-white border border-gray-200 hover:bg-violet-50 hover:border-violet-300 hover:text-violet-600 text-gray-700 text-sm font-medium py-2.5 rounded-lg transition-colors"
        >
          Masuk sebagai Tamu
        </button>

      </div>
    </main>
  );
}