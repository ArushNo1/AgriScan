export async function POST(request) {
  try {
      const formData = await request.formData();
      const file = formData.get("image");

      if (!file) {
          return new Response(
              JSON.stringify({ message: "No file uploaded" }),
              { status: 400, headers: { "Content-Type": "application/json" } }
          );
      }

      // Forward the request to the FastAPI backend
      const backendResponse = await fetch("http://172.29.53.168:8000/analyze", {
          method: "POST",
          body: formData,
      });

      const contentType = backendResponse.headers.get("content-type");
      if (!backendResponse.ok || !contentType || !contentType.includes("application/json")) {
          throw new Error("Invalid response from backend");
      }

      const data = await backendResponse.json();
      return new Response(JSON.stringify(data), {
          status: 200,
          headers: { "Content-Type": "application/json" },
      });
  } catch (error) {
      console.error("Error forwarding request to backend:", error);
      return new Response(
          JSON.stringify({ message: "Internal Server Error" }),
          { status: 500, headers: { "Content-Type": "application/json" } }
      );
  }
}