import Ubuntu from "../components/ubuntu";
import ReactGA from 'react-ga4';
import Meta from "../components/SEO/Meta";
import { useEffect } from 'react';

const TRACKING_ID = process.env.NEXT_PUBLIC_TRACKING_ID;

function App() {
  useEffect(() => {
    // Initialize Google Analytics only on the client
    if (typeof window !== 'undefined' && TRACKING_ID) {
      try {
        ReactGA.initialize(TRACKING_ID);
      } catch (e) {
        // fail silently in case analytics initialization breaks
        console.warn('ReactGA initialize failed:', e);
      }
    }
  }, []);

  return (
    <>
      <Meta />
      <Ubuntu />
    </>
  )
}

export default App;
