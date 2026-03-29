import { Outlet, NavLink } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="flex min-h-screen bg-base-100">
      {/* Sidebar */}
      <aside className="fixed top-0 left-0 h-screen w-56 bg-neutral text-neutral-content flex flex-col z-20">
        <div className="p-4 text-lg font-bold border-b border-neutral-700">Menu</div>
        <nav className="p-3">
          <NavLink to="/" className={({ isActive }) =>
              `btn w-full justify-start gap-2 text-sm ${isActive ? 'btn-primary' : 'btn-ghost text-neutral-content'}`
            }>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
            Products
          </NavLink>
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col overflow-hidden ml-56">
        <header className="px-6 py-4 border-b border-gray-500">
          <h1 className="text-xl font-bold tracking-wide">Product List</h1>
        </header>
        <div className="flex-1 overflow-auto p-4">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
