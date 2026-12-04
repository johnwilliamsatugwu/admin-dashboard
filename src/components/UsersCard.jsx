function UsersCard ({name, username, email}) {
    return(
        <div className="bg-white p-6 rounded-xl shadow-sm 
             hover:shadow-lg trasition duration-300 cursor-pointer">

            <h3 className="text-gray-500 font-medium">
                {name}
            </h3 >
            <p className="text-sm font-bold mt-2 text-gray-900">
                {username}
            </p>
            <p className="text-sm font-bold mt-2 text-gray-900">
                {email}
            </p>


        </div>
    );
};