
export const sendNotification = async () => {
    const WEBHOOK_URL = "https://discord.com/api/webhooks/1447901344911331372/6Z5UdTj_Rd2lzu8le6UStp0YUu2qDPLXKNQizqzlTdCGeNZKoL9itD-hQOSsbbXac5gm";

    try {
        await fetch(WEBHOOK_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                content: "💍 **SHE SAID YES!** (or at least clicked the button) ❤️ \n\n*\"I love you too\"* - Spriha just now.",
                username: "Proposal App Bot",
                avatar_url: "https://em-content.zobj.net/source/microsoft-teams/363/ring_1f48d.png"
            }),
        });
    } catch (error) {
        console.error("Failed to send notification:", error);
        // Silently fail to not disturb the user experience
    }
};
