// app.js (Feature/Login-Test Branch Code)
console.log("==========================================");
console.log("🛠️ FEATURE BRANCH: TESTING LOGIN SYSTEM...");
console.log("==========================================");

function loginCheck(user, pass) {
    if (user === "demo" && pass === "secure123") {
        return "✅ Login Success!";
    }
    return "❌ Login Failed!";
}

// আমরা টেস্ট রান করে দেখছি ফাংশন ঠিকঠাক কাজ করছে কিনা
console.log(loginCheck("demo", "secure123"));

// বিল্ড সাকসেস
process.exit(0);
