import VideoLoadingSpinner from "@/components/video/VideoLoadingSpinner"

export default function Loading() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        background: "#f5f8ff",
      }}
    >
      <VideoLoadingSpinner />
    </div>
  )
}
