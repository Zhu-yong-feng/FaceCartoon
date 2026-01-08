import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar";
import { Sparkles, Trash2, Download, Heart, Play } from "lucide-react";

// Mock data for demonstration
const mockCharacters = [
  { id: 1, name: "Super Hero Me", template: "Superhero", createdAt: "2025-01-07" },
  { id: 2, name: "Anime Style", template: "Anime Girl", createdAt: "2025-01-06" },
  { id: 3, name: "Robot Avatar", template: "Robot", createdAt: "2025-01-05" },
];

const mockVideos = [
  { id: 1, name: "Dance Video", characterId: 1, duration: "5s", createdAt: "2025-01-07" },
  { id: 2, name: "Jumping Animation", characterId: 2, duration: "3s", createdAt: "2025-01-06" },
];

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {/* Header */}
      <header className="bg-muted/30 pt-10 pb-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">My Gallery</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Your characters and videos
              </p>
            </div>
            <Button variant="outline" size="sm" className="border-primary/50 text-primary hover:bg-primary/10">
              <Sparkles className="mr-2 h-4 w-4" />
              Create New
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Characters Section */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Characters</h2>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                {mockCharacters.length} / 100 (Free tier)
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {mockCharacters.map((character) => (
              <div
                key={character.id}
                className="group rounded-xl border bg-card overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="aspect-square bg-muted flex items-center justify-center relative">
                  <div className="w-24 h-24 rounded-full bg-primary/20" />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button
                      className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                      title="Like"
                    >
                      <Heart className="h-5 w-5 text-white" />
                    </button>
                    <button
                      className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                      title="Download"
                    >
                      <Download className="h-5 w-5 text-white" />
                    </button>
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  <h3 className="font-semibold truncate">{character.name}</h3>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{character.template}</span>
                    <span>{character.createdAt}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1">
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}

            {/* Create New Card */}
            <div className="rounded-xl border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 transition-colors flex items-center justify-center aspect-square bg-muted/30">
              <button className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Sparkles className="h-12 w-12" />
                <span className="font-medium">Create New</span>
              </button>
            </div>
          </div>
        </section>

        {/* Videos Section */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Videos</h2>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                {mockVideos.length} / 30 (Free tier)
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {mockVideos.map((video) => (
              <div
                key={video.id}
                className="group rounded-xl border bg-card overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="aspect-video bg-muted flex items-center justify-center relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                      <Play className="h-8 w-8 text-primary fill-primary" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/70 rounded text-xs text-white">
                    {video.duration}
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  <h3 className="font-semibold truncate">{video.name}</h3>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Character #{video.characterId}</span>
                    <span>{video.createdAt}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1">
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}

            {/* Empty state */}
            {mockVideos.length === 0 && (
              <div className="col-span-full py-12 text-center text-muted-foreground">
                <Sparkles className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium mb-2">No videos yet</p>
                <p className="text-sm">Create your first animated video!</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
