import LoadingSpinner from "@/components/common/LoadingSpinner"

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
      <LoadingSpinner />
    </div>
  )
}
