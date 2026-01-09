"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar";
import { PageHeader } from "@/components/shared/page-header";
import { Upload, Sparkles, Play, Download } from "lucide-react";
import { bodyTemplates, accessories, bodyColors } from "@/data/gallery";

export default function WorkspacePage() {
  const router = useRouter();
  const [selectedTemplate, setSelectedTemplate] = useState<string>("");
  const [aiPrompt, setAiPrompt] = useState<string>("");
  const [adjustments, setAdjustments] = useState({
    headSize: 100,
    positionX: 50,
    positionY: 50,
    rotation: 0,
  });
  const [selectedAccessories, setSelectedAccessories] = useState<string[]>([]);
  const [selectedColor, setSelectedColor] = useState<string>("");

  const handleTemplateSelect = (template: string) => {
    setSelectedTemplate(template);
  };

  const handleAccessoryToggle = (accessory: string) => {
    setSelectedAccessories((prev) =>
      prev.includes(accessory)
        ? prev.filter((a) => a !== accessory)
        : [...prev, accessory]
    );
  };

  const handleAdjustmentChange = (key: keyof typeof adjustments, value: number) => {
    setAdjustments((prev) => ({ ...prev, [key]: value }));
  };

  const handleExport = () => {
    // TODO: Implement export functionality
    console.log("Export clicked", {
      template: selectedTemplate,
      adjustments,
      accessories: selectedAccessories,
      color: selectedColor,
    });
    alert("Export functionality coming soon!");
  };

  const handleGenerateVideo = () => {
    // TODO: Implement video generation
    console.log("Generate video clicked");
    alert("Video generation functionality coming soon!");
  };

  const handleAiGenerate = () => {
    // TODO: Implement AI generation
    console.log("AI generate clicked", { prompt: aiPrompt });
    alert("AI generation functionality coming soon!");
  };

  const handleFileUpload = () => {
    // TODO: Implement file upload
    console.log("File upload clicked");
    alert("File upload functionality coming soon!");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <PageHeader
        title="Workspace"
        description="Create your cartoon character"
        actions={
          <>
            <Button
              variant="outline"
              size="sm"
              className="border-muted-foreground/20"
              onClick={handleExport}
              aria-label="Export your creation"
            >
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-primary/50 text-primary hover:bg-primary/10"
              onClick={handleGenerateVideo}
              aria-label="Generate video from your character"
            >
              <Play className="mr-2 h-4 w-4" />
              Generate Video
            </Button>
          </>
        }
      />

      {/* Main Workspace */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-[280px_1fr_280px] gap-6">
          {/* Left Panel - Templates */}
          <aside className="space-y-6" aria-label="Body templates and AI generation">
            <section className="space-y-4">
              <h2 className="text-lg font-semibold" id="templates-heading">
                Body Templates
              </h2>
              <div
                className="space-y-2"
                role="group"
                aria-labelledby="templates-heading"
              >
                <div className="grid grid-cols-2 gap-2">
                  {bodyTemplates.map((template) => (
                    <button
                      key={template}
                      onClick={() => handleTemplateSelect(template)}
                      className={`aspect-square rounded-lg border-2 transition-colors p-2 flex flex-col items-center justify-center space-y-2 group ${
                        selectedTemplate === template
                          ? "border-primary bg-primary/10"
                          : "border-muted hover:border-primary"
                      }`}
                      aria-pressed={selectedTemplate === template}
                      aria-label={`Select ${template} template`}
                    >
                      <div className="w-12 h-12 rounded-full bg-muted group-hover:bg-primary/20 transition-colors" />
                      <span className="text-xs text-center">{template}</span>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-lg font-semibold" id="ai-generation-heading">
                AI Generation
              </h2>
              <div className="space-y-2" aria-labelledby="ai-generation-heading">
                <label htmlFor="ai-prompt" className="sr-only">
                  Describe your custom cartoon body
                </label>
                <textarea
                  id="ai-prompt"
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="Describe your custom cartoon body... (e.g., 'A cute astronaut in a white space suit')"
                  className="w-full h-32 rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none"
                  aria-describedby="ai-prompt-description"
                />
                <span id="ai-prompt-description" className="sr-only">
                  Enter a detailed description of the cartoon body you want to generate
                </span>
                <Button
                  className="w-full"
                  variant="outline"
                  onClick={handleAiGenerate}
                >
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate with AI
                </Button>
              </div>
            </section>
          </aside>

          {/* Center - Canvas */}
          <main
            className="flex items-center justify-center"
            aria-label="Character preview canvas"
          >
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
              <Button onClick={handleFileUpload}>
                <Upload className="mr-2 h-4 w-4" />
                Choose File
              </Button>
            </div>
          </main>

          {/* Right Panel - Adjustments */}
          <aside
            className="space-y-6"
            aria-label="Character adjustments and customization"
          >
            <section className="space-y-4">
              <h2 className="text-lg font-semibold" id="adjustments-heading">
                Adjustments
              </h2>
              <div className="space-y-4" aria-labelledby="adjustments-heading">
                <div className="space-y-2">
                  <label htmlFor="head-size" className="text-sm font-medium">
                    Head Size
                  </label>
                  <input
                    id="head-size"
                    type="range"
                    min="50"
                    max="150"
                    value={adjustments.headSize}
                    onChange={(e) =>
                      handleAdjustmentChange("headSize", Number(e.target.value))
                    }
                    className="w-full"
                    aria-valuenow={adjustments.headSize}
                    aria-valuemin={50}
                    aria-valuemax={150}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="position-x" className="text-sm font-medium">
                    Position X
                  </label>
                  <input
                    id="position-x"
                    type="range"
                    min="0"
                    max="100"
                    value={adjustments.positionX}
                    onChange={(e) =>
                      handleAdjustmentChange("positionX", Number(e.target.value))
                    }
                    className="w-full"
                    aria-valuenow={adjustments.positionX}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="position-y" className="text-sm font-medium">
                    Position Y
                  </label>
                  <input
                    id="position-y"
                    type="range"
                    min="0"
                    max="100"
                    value={adjustments.positionY}
                    onChange={(e) =>
                      handleAdjustmentChange("positionY", Number(e.target.value))
                    }
                    className="w-full"
                    aria-valuenow={adjustments.positionY}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="rotation" className="text-sm font-medium">
                    Rotation
                  </label>
                  <input
                    id="rotation"
                    type="range"
                    min="-30"
                    max="30"
                    value={adjustments.rotation}
                    onChange={(e) =>
                      handleAdjustmentChange("rotation", Number(e.target.value))
                    }
                    className="w-full"
                    aria-valuenow={adjustments.rotation}
                    aria-valuemin={-30}
                    aria-valuemax={30}
                  />
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-lg font-semibold" id="accessories-heading">
                Accessories
              </h2>
              <div
                className="grid grid-cols-3 gap-2"
                role="group"
                aria-labelledby="accessories-heading"
              >
                {accessories.map((item) => (
                  <button
                    key={item}
                    onClick={() => handleAccessoryToggle(item)}
                    className={`aspect-square rounded-lg border transition-colors flex items-center justify-center text-xs ${
                      selectedAccessories.includes(item)
                        ? "border-primary bg-primary/10"
                        : "border-muted hover:border-primary"
                    }`}
                    aria-pressed={selectedAccessories.includes(item)}
                    aria-label={`Toggle ${item.toLowerCase()} accessory`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-lg font-semibold" id="color-heading">
                Body Color
              </h2>
              <div
                className="flex flex-wrap gap-2"
                role="radiogroup"
                aria-labelledby="color-heading"
              >
                {bodyColors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-8 h-8 rounded-full border-2 hover:scale-110 transition-transform ${
                      selectedColor === color
                        ? "border-foreground scale-110"
                        : "border-background"
                    }`}
                    style={{ backgroundColor: color }}
                    aria-label={`Select color ${color}`}
                    aria-pressed={selectedColor === color}
                  />
                ))}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
