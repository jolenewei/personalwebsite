import Studio from "./pages/studio";
import Preview from "./pages/preview";

export default function App() {
  const preview = window.location.pathname.match(/^\/v([12])\/?$/);
  if (preview) return <Preview version={Number(preview[1])} />;
  return <Studio />;
}
