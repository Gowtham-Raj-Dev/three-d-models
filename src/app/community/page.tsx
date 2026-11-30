import CommunityBoard from "@/components/CommunityBoard";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Community Messages — 3D Model Requests & Feedback",
  description:
    "Request new free GLB/GLTF 3D models, report rigging or texture issues, or share Scene Builder feedback for models.codelove.in.",
  path: "/community/",
});

export default function CommunityPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 sm:pt-10">
      <CommunityBoard
        site="models.codelove.in"
        siteName="3D Models"
        subtitle="Request rigged characters, cars, animals or props, report GLB/GLTF viewer issues, or share Scene Builder ideas. Replies from Gowtham appear right here."
        topics={["Model Request", "Rigging & Animations", "GLB Viewer", "Scene Builder", "License / Credit"]}
        placeholder="Which 3D model or pack would you like added, or how did a model work in Blender / Three.js / Unity?"
        theme="dark"
        accent="#7c3aed"
        accentInk="#ffffff"
      />
    </div>
  );
}
