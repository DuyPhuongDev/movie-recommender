"use client";

import { useState } from "react";
import { Plus, ArrowUpDown } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Badge } from "@/shared/components/ui/badge";

const communityTags = [
  { name: "Pixar", count: 172, color: "green" },
  { name: "animation", count: 105, color: "green" },
  { name: "Disney", count: 73, color: "green" },
  { name: "funny", count: 64, color: "green" },
  { name: "Tom Hanks", count: 66, color: "green" },
  { name: "friendship", count: 51, color: "green" },
  { name: "witty", count: 52, color: "green" },
  { name: "computer anim...", count: 47, color: "green" },
  { name: "children", count: 44, color: "orange" },
  { name: "comedy", count: 44, color: "green" },
  { name: "toys", count: 39, color: "green" },
  { name: "adventure", count: 38, color: "green" },
  { name: "family", count: 37, color: "green" },
  { name: "clever", count: 33, color: "green" },
  { name: "humorous", count: 29, color: "green" },
  { name: "classic", count: 25, color: "green" },
  { name: "animated", count: 22, color: "green" },
  { name: "buddy movie", count: 17, color: "green" },
  { name: "imdb top 250", count: 16, color: "green" },
  { name: "kids", count: 15, color: "red" },
  { name: "fun", count: 12, color: "green" },
  { name: "cartoon", count: 12, color: "gray" },
  { name: "cgi", count: 12, color: "green" },
  { name: "toy", count: 11, color: "green" },
  { name: "jealousy", count: 5, color: "red" },
  { name: "Family cartoon", count: 4, color: "red" },
  { name: "reflection", count: 4, color: "gray" },
  { name: "unlikely friends...", count: 5, color: "gray" },
  { name: "first of series", count: 3, color: "gray" },
  { name: "friends", count: 3, color: "green" },
  { name: "redemption", count: 3, color: "red" },
  { name: "rivalry", count: 3, color: "red" },
  { name: "unusual friend...", count: 3, color: "gray" },
  { name: "Tim Allen", count: 8, color: "gray" },
  { name: "National Film R...", count: 3, color: "green" },
  { name: "cowboy", count: 3, color: "red" },
  { name: "dinosaur", count: 3, color: "gray" },
  { name: "toy story", count: 3, color: "green" },
  { name: "child", count: 2, color: "gray" },
  { name: "cult film", count: 2, color: "gray" },
  { name: "directorial debut", count: 2, color: "gray" },
  { name: "dog", count: 2, color: "red" },
  { name: "enemies beco...", count: 2, color: "gray" },
  { name: "buddy", count: 2, color: "gray" },
  { name: "family relation...", count: 2, color: "gray" },
  { name: "loyalty", count: 2, color: "gray" },
  { name: "rescue mission", count: 2, color: "gray" },
  { name: "selflessness", count: 2, color: "gray" },
  { name: "soundtrack", count: 2, color: "red" },
  { name: "teamwork", count: 2, color: "gray" },
];

const tagColorMap = {
  green: "bg-green-700/80 hover:bg-green-700 text-white border-green-600",
  red: "bg-red-900/60 hover:bg-red-900/80 text-white border-red-800",
  orange: "bg-orange-700/70 hover:bg-orange-700 text-white border-orange-600",
  gray: "bg-gray-700/70 hover:bg-gray-700 text-white border-gray-600",
};

export function TagSystem() {
  const [userTags, setUserTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState("");
  const [viewMode, setViewMode] = useState<"top" | "all">("top");

  const handleAddTag = () => {
    if (newTag.trim() && !userTags.includes(newTag.trim())) {
      setUserTags([...userTags, newTag.trim()]);
      setNewTag("");
    }
  };

  const handleRemoveUserTag = (tag: string) => {
    setUserTags(userTags.filter((t) => t !== tag));
  };

  const handleAddCommunityTag = (tag: string) => {
    if (!userTags.includes(tag)) {
      setUserTags([...userTags, tag]);
    }
  };

  const displayedTags =
    viewMode === "top" ? communityTags.slice(0, 30) : communityTags;

  return (
    <div className="space-y-8">
      {/* Your Tags Section */}
      <div className="bg-card rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold mb-4">Your Tags</h3>

        <div className="flex gap-2 mb-4">
          <Input
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Enter" && (e.preventDefault(), handleAddTag())
            }
            placeholder="add a tag"
            className="bg-secondary border-border"
          />
          <Button
            onClick={handleAddTag}
            size="icon"
            className="shrink-0 bg-muted hover:bg-muted/80 text-foreground"
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>

        {userTags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {userTags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="px-3 py-1 bg-primary hover:bg-primary/90 text-white cursor-pointer"
                onClick={() => handleRemoveUserTag(tag)}
              >
                {tag}
                <span className="ml-2 text-xs">×</span>
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* Community Tags Section */}
      <div className="bg-card rounded-lg p-6 border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Community Tags</h3>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">view:</span>
              <Button
                variant={viewMode === "top" ? "secondary" : "ghost"}
                size="sm"
                className="h-7 px-3"
                onClick={() => setViewMode("top")}
              >
                top
              </Button>
              <Button
                variant={viewMode === "all" ? "secondary" : "ghost"}
                size="sm"
                className="h-7 px-3"
                onClick={() => setViewMode("all")}
              >
                all
              </Button>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">sort by:</span>
              <Button variant="ghost" size="sm" className="h-7 px-3 gap-1">
                relevance
                <ArrowUpDown className="w-3 h-3" />
              </Button>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {displayedTags.map((tag, index) => (
            <button
              key={index}
              onClick={() => handleAddCommunityTag(tag.name)}
              className={`inline-flex items-center gap-2 px-3 py-1 rounded text-xs font-medium border transition-colors ${
                tagColorMap[tag.color as keyof typeof tagColorMap]
              }`}
            >
              <span className="opacity-80">×{tag.count}</span>
              <span>{tag.name}</span>
              <Plus className="w-3 h-3" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
