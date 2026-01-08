import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar";
import { Upload, Sparkles, Play, Download } from "lucide-react";

export default function WorkspacePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {/* Header */}
      <header className="bg-muted/30 pt-10 pb-6">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Workspace</h1>
            <p className="text-sm text-muted-foreground mt-1">Create your cartoon character</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="border-muted-foreground/20">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button variant="outline" size="sm" className="border-primary/50 text-primary hover:bg-primary/10">
              <Play className="mr-2 h-4 w-4" />
              Generate Video
            </Button>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-[280px_1fr_280px] gap-6">
          {/* Left Panel - Templates */}
          <aside className="space-y-6">
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Body Templates</h2>
              <div className="space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  {[
                    "Stickman",
                    "Ultraman",
                    "Superhero",
                    "Anime Boy",
                    "Anime Girl",
                    "Robot",
                    "Animal",
                    "Fantasy",
                    "Pixel Art",
                    "3D Cartoon",
                  ].map((template) => (
                    <button
                      key={template}
                      className="aspect-square rounded-lg border-2 border-muted hover:border-primary transition-colors p-2 flex flex-col items-center justify-center space-y-2 group"
                    >
                      <div className="w-12 h-12 rounded-full bg-muted group-hover:bg-primary/20 transition-colors" />
                      <span className="text-xs text-center">{template}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-lg font-semibold">AI Generation</h2>
              <div className="space-y-2">
                <textarea
                  placeholder="Describe your custom cartoon body... (e.g., 'A cute astronaut in a white space suit')"
                  className="w-full h-32 rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none"
                />
                <Button className="w-full" variant="outline">
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate with AI
                </Button>
              </div>
            </div>
          </aside>

          {/* Center - Canvas */}
          <main className="flex items-center justify-center">
            <div className="relative w-full max-w-lg aspect-square rounded-xl border-2 border-dashed border-muted-foreground/25 flex flex-col items-center justify-center space-y-4 bg-muted/30">
              <Upload className="h-16 w-16 text-muted-foreground" />
              <div className="text-center space-y-2">
                <h3 className="text-lg font-semibold">Upload Your Photo</h3>
                <p className="text-sm text-muted-foreground">
                  Drag and drop or click to upload
                </p>
                <p className="text-xs text-muted-foreground">
                  JPG, PNG, WEBP • Max 10MB
                </p>
              </div>
              <Button>
                <Upload className="mr-2 h-4 w-4" />
                Choose File
              </Button>
            </div>
          </main>

          {/* Right Panel - Adjustments */}
          <aside className="space-y-6">
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Adjustments</h2>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Head Size</label>
                  <input
                    type="range"
                    min="50"
                    max="150"
                    defaultValue="100"
                    className="w-full"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Position X</label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    defaultValue="50"
                    className="w-full"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Position Y</label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    defaultValue="50"
                    className="w-full"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Rotation</label>
                  <input
                    type="range"
                    min="-30"
                    max="30"
                    defaultValue="0"
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Accessories</h2>
              <div className="grid grid-cols-3 gap-2">
                {["Hat", "Glasses", "Necklace", "Earrings", "Crown", "Wings"].map(
                  (item) => (
                    <button
                      key={item}
                      className="aspect-square rounded-lg border border-muted hover:border-primary transition-colors flex items-center justify-center text-xs"
                    >
                      {item}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Body Color</h2>
              <div className="flex flex-wrap gap-2">
                {[
                  "#FF6B6B",
                  "#4ECDC4",
                  "#45B7D1",
                  "#96CEB4",
                  "#FFEAA7",
                  "#DDA0DD",
                  "#98D8C8",
                  "#F7DC6F",
                ].map((color) => (
                  <button
                    key={color}
                    className="w-8 h-8 rounded-full border-2 border-background hover:scale-110 transition-transform"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
