export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center px-4">
      <div className="max-w-2xl text-center bg-white shadow-lg rounded-2xl p-10 border border-gray-100 animate-fadeIn">
        <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">
          👋 Welcome to the <span className="text-blue-600">Corporate Intranet Portal</span>
        </h1>
        <p className="mt-4 text-lg text-gray-600 leading-relaxed">
          Your centralized platform for <span className="font-semibold text-gray-800">employees</span> and 
          <span className="font-semibold text-gray-800"> admins</span>.  
          Stay connected, manage tasks, and collaborate seamlessly.
        </p>

      </div>
    </div>
  );
}

