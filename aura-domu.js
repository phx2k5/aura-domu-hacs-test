const VERSION = '1.0.0';
const testLabel = `AURA-TEST v${VERSION}`;

console.info(testLabel);

async function fetchAsset(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} for ${url.pathname}`);
  }
  return response;
}

await Promise.all([
  fetchAsset(new URL('./i18n-de.json', import.meta.url))
    .then(response => response.json())
    .then(messages => {
      console.info(`${testLabel} hello:`, messages.hello);
      if (Object.hasOwn(messages, 'hello2')) {
        console.info(`${testLabel} hello2:`, messages.hello2);
      }
    })
    .catch(error => console.error(`${testLabel} i18n-de.json:`, error.message)),
  fetchAsset(new URL('./img-test.webp', import.meta.url))
    .then(response => response.arrayBuffer())
    .then(body => console.info(`${testLabel} img-test.webp: ${body.byteLength} bytes`))
    .catch(error => console.error(`${testLabel} img-test.webp:`, error.message)),
]);
