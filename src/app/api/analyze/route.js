import sharp from "sharp";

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
  
      console.log("Received file:", file.name, file.size, file.type);
  
      const arrayBuffer = await file.arrayBuffer();
      const inputBuffer = Buffer.from(arrayBuffer);
      console.log("File Buffer:", inputBuffer);
      const pngBuffer = sharp(inputBuffer).png().toBuffer();
      

      //!TODO: Finish the API and send the image over to keras model
  
      return new Response(
        JSON.stringify({ message: "File received" }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    } catch (error) {
      console.error("Error handling POST /api/analyze:", error.stack);
      return new Response(
        JSON.stringify({ message: "Internal Server Error" }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }
  }
  