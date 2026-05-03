/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from "./components/Header";
import ChatInterface from "./components/ChatInterface";
import { Sprout } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex flex-col">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-[0.03] flex justify-between p-10">
        <Sprout className="w-96 h-96 -translate-x-20 -translate-y-20 rotate-45" />
        <Sprout className="w-96 h-96 translate-x-20 translate-y-96 -rotate-12" />
      </div>

      <Header />
      
      <main className="flex-1 w-full mx-auto px-2 sm:px-4 flex flex-col">
        <div className="mt-4 mb-2 text-center hidden sm:block">
          <h2 className="text-2xl font-bold text-primary-dark">Khushamdeed Kisan Bhai!</h2>
          <p className="text-gray-600">Apni fasal ki behtari ke liye madad haasil karein.</p>
        </div>
        
        <ChatInterface />
      </main>

      <footer className="py-2 text-center text-[10px] text-primary/40 sm:block hidden">
        © 2026 KisanAI Pakistan • Made for Pakistani Farmers
      </footer>
    </div>
  );
}
