import { Outlet } from "react-router"

const admin_layout = () => {
  return (
    <div className='admin-layout'>
      MobileSidebar
      <aside className="w-full max-w-[270x] hidden lg:block">SideBar</aside>
      <aside classname ="children">
        <Outlet/>
      </aside>
    </div>
  )
}

export default admin_layout