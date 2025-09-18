import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Eye, FileText, Highlighter, Save, Share2, Upload } from 'lucide-react';

function LandingFeatureCard() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-800/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-bold text-white">Powerful Features</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Everything you need to annotate and organize your PDF documents efficiently
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="bg-gray-800 border-gray-700 text-white">
            <CardHeader>
              <Upload className="h-12 w-12 text-blue-500 mb-4" />
              <CardTitle>Easy Upload</CardTitle>
              <CardDescription className="text-gray-400">
                Drag and drop your PDF files or browse to upload. Supports files up to 50MB.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-gray-800 border-gray-700 text-white">
            <CardHeader>
              <Highlighter className="h-12 w-12 text-yellow-500 mb-4" />
              <CardTitle>Smart Highlighting</CardTitle>
              <CardDescription className="text-gray-400">
                Highlight text with multiple colors and add detailed annotations to your highlights.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-gray-800 border-gray-700 text-white">
            <CardHeader>
              <Eye className="h-12 w-12 text-green-500 mb-4" />
              <CardTitle>PDF Viewer</CardTitle>
              <CardDescription className="text-gray-400">
                View your PDFs with zoom controls, page navigation, and responsive design.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-gray-800 border-gray-700 text-white">
            <CardHeader>
              <Save className="h-12 w-12 text-purple-500 mb-4" />
              <CardTitle>Auto Save</CardTitle>
              <CardDescription className="text-gray-400">
                Your highlights are automatically saved and synced across all your devices.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-gray-800 border-gray-700 text-white">
            <CardHeader>
              <Share2 className="h-12 w-12 text-pink-500 mb-4" />
              <CardTitle>Share & Collaborate*</CardTitle>
              <CardDescription className="text-gray-400">
                Share your annotated PDFs with others and collaborate on documents in real-time (coming soon).
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-gray-800 border-gray-700 text-white">
            <CardHeader>
              <FileText className="h-12 w-12 text-indigo-500 mb-4" />
              <CardTitle>Organize Documents</CardTitle>
              <CardDescription className="text-gray-400">
                Keep your PDFs organized with folders.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </section>
  )
}
export default LandingFeatureCard