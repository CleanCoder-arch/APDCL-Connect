require("dotenv").config();

const supabase = require("./src/config/supabase");

(async () => {
    try {
        console.log("URL:", process.env.SUPABASE_URL);

        const { data, error } = await supabase
            .from("departments")
            .select("*");

        console.log("Data:", data);
        console.log("Error:", error);
    } catch (err) {
        console.error("Exception:", err);
    }
})();