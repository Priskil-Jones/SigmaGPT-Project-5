import "dotenv/config";

const getOpenAIAPIResponse = async(message) => {
     const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${process.env.GEMINI_API_KEY}`
        },
        body: JSON.stringify({
            "model": "gemini-3.5-flash-lite",
            messages: [{
                "role": "user",
                "content": message
            }]
        })
    };

    try {
        const response = await fetch("https://generativelanguage.googleapis.com/v1beta/openai/chat/completions", options);
        const data = await response.json();
        // console.log(data.choices[0].message.content);   //reply
        return data.choices[0].message.content;            //reply
    } catch(err) {
        console.log(err);
    }
}

export default getOpenAIAPIResponse;