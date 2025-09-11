import vscode from "@/public/vscode.png";

export default function Home() {
  return (
    // Home
    <div>
      {/* Navigation Bar */}
      <div className="flex justify-center items-center font-Montserrat font-bold">
        <ul className="flex justify-center items-center my-10 max-w-2xl rounded-[15] shadow-xl">
          <button className="mx-3 my-1 py-1 px-4 bg-[#FED64B] rounded-[10] inset-shadow-md inset-shadow-black cursor-pointer">Home</button>
          <button className="mx-3 my-1 py-1 px-2 cursor-pointer">About Us</button>
          <button className="mx-3 my-1 py-1 px-2 cursor-pointer">Services</button>
          <button className="mx-3 my-1 py-1 px-2 cursor-pointer">Gallery</button>
        </ul>
      </div>
      {/* Landing Page */}
      <div className="flex justify-center align-center">
        <div className="relative inline-block">
          <img src="vscode.png" alt="" className="absolute left-[-5cm] w-[142px] rotate-[6rad] pointer-events-none select-none" />
          <div className="flex flex-col justify-center items-center">
            <h1 className="text-6xl w-190 mt-15">we are,</h1>
            <h1 className="flex justify-center items-center text-8xl font-bold text-[#FEC11C] text-shadow-lg/20 tracking-[-11px]">SWARNA WORKS</h1>
            <h1 className="flex justify-end text-right w-190 text-6xl">One Agency, <br />Thousand Solution</h1>
            <div className="flex justify-end w-190">
              <button className="mt-4 p-2 px-9 bg-[#FED64B] font-Montserrat font-bold text-xl rounded-full shadow-md hover:shadow-lg cursor-pointer">Get Started</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
