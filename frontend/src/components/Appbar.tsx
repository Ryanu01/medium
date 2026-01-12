import { Link, useNavigate } from "react-router-dom"

export const AppBar = () => {
    const navigate = useNavigate()
     return <div className="border-b flex justify-between px-10 py-3">
        <Link to={'/blogs'} className="flex font-bold text-2xl flex-col justify-center cursor-pointer">
                Medium
        </Link>    
        <div className="flex items-center gap-4">
            <Link to={`/publish`}>
                <button type="button" className="mr-4 text-white bg-green-700 hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-300 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2">New</button>
            </Link>
            <Avatar />
        </div>
    </div>
}

export const Avatar = ()  => {
    return <div className="rounded-full w-10 h-10 bg-slate-300 flex flex-col p-1.5 justify-center">
            <div className="flex justify-center">
                {localStorage.getItem("user")?.charAt(1).toUpperCase()}
            </div>
        </div>
}