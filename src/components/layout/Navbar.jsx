import { Search, Menu } from 'lucide-react'

const Navbar = () => {
  return (
    <div className="h-[70px] bg-white border-b border-gray-200 flex items-center justify-between px-6">

      <div className="flex items-center gap-3 border border-gray-300 rounded-md px-3 py-2 w-[350px]">
        <input
          type="text"
          placeholder="Find influencers to collaborate with"
          className="outline-none w-full text-sm"
        />
        <Search size={18} className="text-gray-400" />
      </div>

      <div className="flex items-center gap-4">

        <button className="bg-yellow-400 text-white text-sm px-4 py-2 rounded-md font-medium">
          Upgrade
        </button>

        <button className="bg-blue-600 text-white text-sm px-4 py-2 rounded-md font-medium">
          + Create Campaign
        </button>

        <div className="w-9 h-9 rounded-full bg-gray-300"></div>

        <Menu size={20} />

      </div>
    </div>
  )
}

export default Navbar