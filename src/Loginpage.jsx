function Loginpage() {
  return (
    <div className="bg-gradient-to-r from-blue-400 to-purple-500 h-screen flex items-center justify-center">

      <div className="bg-white p-8 rounded-lg">
        <h2 className="text-center text-3xl font-semibold">Login</h2>
        <div className="mb-6">
          <label className="text-lg font-medium">Username</label>
          <input type="text" placeholder="enter username" className="w-full border border-gray-300 p-3"/>
        </div>
         <div className="mb-6">
          <label className="text-lg font-medium">Password</label>
          <input type="text" placeholder="enter password" className="w-full border border-gray-300 p-3"/>
        </div>
        <button className="bg-blue-500 text-white p-3 rounded-lg w-full ">Log In</button>
      </div>

    </div>
  )
}

export default Loginpage;
