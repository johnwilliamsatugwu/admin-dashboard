function Sidebar () {

    const menuItems = [
        {
            id: 1,
            title: "Dashboard",

        },
        {
            id: 2,
            title: "Analytics"
        
        },
        {
            id: 3,
            title: "Products"
        },
        {
            id:4,
            title: "Orders"
        },
        {
            id:5,
            title: "Customers"
        },
        {
            id:6,
            title: "Settings"
        }
    ]

    const navButton = "text-left p-3 rounded-lg hover:bg-gray-800 transition ";
    return (
        <aside className="bg-gray-900 text-white w-64 h-screen flex flex-col justify-between p-5">
            <div>
                <h1 className="text-2xl font-bold mb-8">
                    Admin
                </h1>
                <nav className="flex flex-col gap-3">
                  {menuItems.map((item) => {
                    <button key={item.id}
                    className={navButton}>
                        {item.title}

                    </button>
                  })}
                </nav>
            </div>
            <button className={navButton}>
                Logout
            </button>
        </aside>
    );
};

export default Sidebar;