import { isAuthenticatedState } from "@/store/auth";
import { useRecoilValue } from "recoil";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Highlighter } from "lucide-react";

function LandingIntroCard() {
  const isAuthenticated = useRecoilValue(isAuthenticatedState);

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
                Annotate PDFs with
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                  {' '}Precision
                </span>
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed">
                Upload and highlight your PDF documents with ease. 
                Create meaningful highlights that help you organize and understand your content better.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              {isAuthenticated ? (
                <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
                  <Link to="/dashboard">
                    Go to Dashboard
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              ) : (
                <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
                  <Link to="/login">
                    Get Started Free
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              )}
              <Button size="lg" variant="outline" className="bg-gray-700 text-white hover:bg-gray-800 hover:text-white px-8 py-3 border-none">
                Learn More
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">10+</div>
                <div className="text-gray-400">PDFs Annotated</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400">5+</div>
                <div className="text-gray-400">Active Users</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400">99.9%</div>
                <div className="text-gray-400">Uptime</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl p-8 backdrop-blur-sm border border-gray-800">
              <div className="bg-gray-800 rounded-xl p-6 space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-gray-400 text-sm ml-4">document.pdf</span>
                </div>
                
                <div className="bg-white rounded-lg p-4 text-gray-900">
                  <div className="space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-yellow-200 rounded w-full relative">
                      <span className="text-sm text-gray-700">This is highlighted text that you can annotate</span>
                    </div>
                    <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                    <div className="h-4 bg-blue-200 rounded w-4/5 relative">
                      <span className="text-sm text-gray-700">Another important section to highlight</span>
                    </div>
                    <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 text-sm text-gray-400">
                  <Highlighter className="h-4 w-4" />
                  <span>3 highlights • 2 annotations</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
export default LandingIntroCard