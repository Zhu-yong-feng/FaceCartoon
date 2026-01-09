"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/layout/footer";
import { PageHeader } from "@/components/shared/page-header";
import { mockCharacters, mockVideos } from "@/data/gallery";
import { Sparkles, Trash2, Download, Heart, Play } from "lucide-react";

export default function GalleryPage() {
  const handleLike = (characterName: string) => {
    // TODO: Implement like functionality
    console.log("Like clicked:", characterName);
    alert(`Liked ${characterName}!`);
  };

  const handleDownloadCharacter = (characterName: string) => {
    // TODO: Implement download functionality
    console.log("Download character clicked:", characterName);
    alert(`Downloading ${characterName}...`);
  };

  const handleEditCharacter = (characterId: number) => {
    // TODO: Implement edit functionality - navigate to workspace with character data
    console.log("Edit character clicked:", characterId);
    alert(`Edit functionality for character #${characterId} coming soon!`);
  };

  const handleDeleteCharacter = (characterId: number, characterName: string) => {
    // TODO: Implement delete functionality with confirmation
    console.log("Delete character clicked:", characterId, characterName);
    if (confirm(`Are you sure you want to delete ${characterName}?`)) {
      alert(`Deleted ${characterName}!`);
    }
  };

  const handleDownloadVideo = (videoId: number, videoName: string) => {
    // TODO: Implement video download functionality
    console.log("Download video clicked:", videoId, videoName);
    alert(`Downloading ${videoName}...`);
  };

  const handleDeleteVideo = (videoId: number, videoName: string) => {
    // TODO: Implement video delete functionality with confirmation
    console.log("Delete video clicked:", videoId, videoName);
    if (confirm(`Are you sure you want to delete ${videoName}?`)) {
      alert(`Deleted ${videoName}!`);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PageHeader
        title="My Gallery"
        description="Your characters and videos"
        actions={
          <Button
            variant="outline"
            size="sm"
            className="border-primary/50 text-primary hover:bg-primary/10"
            asChild
          >
            <Link href="/workspace">
              <Sparkles className="mr-2 h-4 w-4" />
              Create New
            </Link>
          </Button>
        }
      />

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
              <article
                key={character.id}
                className="group rounded-xl border bg-card overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="aspect-square bg-muted flex items-center justify-center relative">
                  <div className="w-24 h-24 rounded-full bg-primary/20" />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button
                      className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                      title="Like"
                      aria-label={`Like ${character.name}`}
                      onClick={() => handleLike(character.name)}
                    >
                      <Heart className="h-5 w-5 text-white" />
                    </button>
                    <button
                      className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                      title="Download"
                      aria-label={`Download ${character.name}`}
                      onClick={() => handleDownloadCharacter(character.name)}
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
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      onClick={() => handleEditCharacter(character.id)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-destructive hover:text-destructive"
                      aria-label={`Delete ${character.name}`}
                      onClick={() =>
                        handleDeleteCharacter(character.id, character.name)
                      }
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </article>
            ))}

            {/* Create New Card */}
            <Link
              href="/workspace"
              className="rounded-xl border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 transition-colors flex items-center justify-center aspect-square bg-muted/30"
            >
              <button className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Sparkles className="h-12 w-12" />
                <span className="font-medium">Create New</span>
              </button>
            </Link>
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
              <article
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
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      onClick={() => handleDownloadVideo(video.id, video.name)}
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-destructive hover:text-destructive"
                      aria-label={`Delete ${video.name}`}
                      onClick={() => handleDeleteVideo(video.id, video.name)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </article>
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

      <Footer />
    </div>
  );
}
