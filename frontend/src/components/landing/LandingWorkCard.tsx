import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { isAuthenticatedState } from "@/store/auth";
import { useRecoilValue } from "recoil";
import { Button } from '../ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

function LandingWorkCard() {
  const isAuthenticated = useRecoilValue(isAuthenticatedState);

  return (
    <>
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-white">How It Works</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Get started with PDF annotation in just a few simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-gray-800 border-gray-700 text-white text-center">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold">1</span>
                </div>
                <CardTitle>Upload Your PDF</CardTitle>
                <CardDescription className="text-gray-400">
                  Sign up for free and upload your PDF documents. Our secure platform supports various file formats.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-gray-800 border-gray-700 text-white text-center">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold">2</span>
                </div>
                <CardTitle>Highlight with Ease</CardTitle>
                <CardDescription className="text-gray-400">
                  Select texts to highlight with bright color that capture your thoughts.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-gray-800 border-gray-700 text-white text-center">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold">3</span>
                </div>
                <CardTitle>Save & Share</CardTitle>
                <CardDescription className="text-gray-400">
                  Your annotations are automatically saved. Share your annotated PDFs with colleagues or export them.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl font-bold text-white">
            Ready to Start Highlighting?
          </h2>
          <p className="text-xl text-blue-100">
            Join other users who are already making their PDFs more meaningful with highlights and annotations.
          </p>
          {isAuthenticated ? (
            <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
              <Link to="/dashboard">
                Go to Dashboard
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          ) : (
            <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
              <Link to="/login">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          )}
        </div>
      </section>
    </>
  )
}
export default LandingWorkCard