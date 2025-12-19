import { Button } from "@/components/ui/button"
import { Link } from "react-router"
import { BookOpen } from "lucide-react"

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-800 rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-foreground">EduAccess</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            
          </div>
          <div className="flex items-center gap-3">
          <Link
                     
                     to={"login"}
                     onClick={() => setIsOpen(false)}
                     className={`flex items-center gap-3  rounded-lg transition-all group relative overflow-hidden`}
                   >
               <button
                 type="submit"
            
                 className="w-full bg-blue-900 hover:bg-blue-900/90 text-primary-foreground font-medium  rounded-lg transition-all duration-300 px-4 py-1 disabled:opacity-50 disabled:cursor-not-allowed"
               >
                 login
               </button>
               </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
