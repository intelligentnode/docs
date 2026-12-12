// Articles that come with a downloadable example. On these, the signup form after the intro
// offers the full code for the guide in place of the general newsletter line.
// Key: the article slug (/articles/<slug>). Value: the .zip under static/examples.
export const GUIDE_CODE = {
  'offline-speech-to-text-python': '/examples/offline-speech-to-text-python/offline-speech-to-text-python.zip',
  'build-ai-gateway-nodejs': '/examples/build-ai-gateway-nodejs/build-ai-gateway-nodejs.zip',
  'build-mcp-server-nodejs': '/examples/build-mcp-server-nodejs/build-mcp-server-nodejs.zip',
  'build-mcp-server-python': '/examples/build-mcp-server-python/build-mcp-server-python.zip',
  'build-ai-voice-agent-python': '/examples/ai-voice-receptionist-python/ai-voice-receptionist-python.zip',
};

export function guideCodeFor(pathname) {
  const [section, slug] = pathname.split('/').filter(Boolean);
  return section === 'articles' && slug ? GUIDE_CODE[slug] || null : null;
}
