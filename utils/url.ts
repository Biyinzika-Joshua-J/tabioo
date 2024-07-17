export function getRootUrl() {
  const protocol = window.location.protocol;
  const hostname = window.location.hostname;
  const port = window.location.port;

  let url = `${protocol}//${hostname}`;

  if (port) {
    url += `:${port}`;
  }

  return url;
}
