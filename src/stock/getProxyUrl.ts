function getImageProxyUrl(url: string) {
  if (url.includes("fra.cloud.appwrite.io")) {
    return url.replace("https://fra.cloud.appwrite.io", "/imageProxy");
  }
  return url;
}

export default getImageProxyUrl;
