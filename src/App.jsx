import "./App.css";
import { VideoPage } from "./components/videoPage";

function App() {
  return (
    <>
      <VideoPage
        url={"https://www.youtube.com/embed/xXLa8fN6M6o?si=-H3IW-dNPowHzaY9"}
      />
      <VideoPage
        url={"https://www.youtube.com/embed/-A87ehezJcs?si=nBPpb1wvD8PI4kJA"}
      />
    </>
  );
}

export default App;
