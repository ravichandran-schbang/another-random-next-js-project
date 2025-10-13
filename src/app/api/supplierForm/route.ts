export async function POST(req: Request) {
    try {
        // console.log("ssss", await req.body)
        const formData = await req.formData();
        const BACKEND_API_URL = process.env.BASE_API_URL + "/supplier-form-submissions";
        const token = process.env.FORM_TOKEN;

        const response = await fetch(BACKEND_API_URL, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: formData,
        });

        let result;
        try {
            result = await response.json();
        } catch {
            const text = await response.text();
            console.error("Backend returned non-JSON:", text);
            return new Response(JSON.stringify({ success: false, message: text }), { status: 500 });
        }

        return new Response(JSON.stringify({ success: response.ok, data: result }), {
            status: response.ok ? 200 : 500,
        });
    } catch (error: any) {
        console.error("Error forwarding form data:", error);
        return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
    }
}
