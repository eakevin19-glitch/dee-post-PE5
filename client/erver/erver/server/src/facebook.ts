import axios from "axios";
import fs from "fs";
import FormData from "form-data";

const VERSION = process.env.META_GRAPH_VERSION || "v27.0";
const PAGE_ID = process.env.FACEBOOK_PAGE_ID;
const TOKEN = process.env.FACEBOOK_PAGE_ACCESS_TOKEN;

const BASE = https://graph.facebook.com/${VERSION};

function checkConfig() {
if (!PAGE_ID || !TOKEN) {
throw new Error("Facebook Page ID or Access Token is missing.");
}
}

// Publish text
export async function publishText(message: string) {
checkConfig();

const response = await axios.post(
${BASE}/${PAGE_ID}/feed,
new URLSearchParams({
message,
access_token: TOKEN!
})
);

return response.data;
}

// Publish photo
export async function publishPhoto(
message: string,
filePath: string
) {
checkConfig();

const form = new FormData();
form.append("message", message);
form.append("source", fs.createReadStream(filePath));
form.append("access_token", TOKEN!);

const response = await axios.post(
${BASE}/${PAGE_ID}/photos,
form,
{ headers: form.getHeaders() }
);

return response.data;
}

// Publish video
export async function publishVideo(
message: string,
filePath: string
) {
checkConfig();

const form = new FormData();
form.append("description", message);
form.append("source", fs.createReadStream(filePath));
form.append("access_token", TOKEN!);

const response = await axios.post(
${BASE}/${PAGE_ID}/videos,
form,
{
headers: form.getHeaders(),
maxBodyLength: Infinity,
maxContentLength: Infinity
}
);

return response.data;
}
