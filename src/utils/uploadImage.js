export const uploadImageToBackend = async (file) => {
    const formData = new FormData();
    formData.append("image", file);

    try {
        const response = await fetch("/api/analyze", {
            method: "POST",
            body: formData,
        });

        const contentType = response.headers.get("content-type");
        if (!response.ok || !contentType || !contentType.includes("application/json")) {
            throw new Error("Invalid response from server");
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error uploading image:", error);
        throw error;
    }
};