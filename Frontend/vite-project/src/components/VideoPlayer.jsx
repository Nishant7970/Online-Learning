import React, { useEffect } from 'react';

const VideoPlayer = ({ videoUrl, onProgressUpdate }) => {

  // Track progress (simple logic)
  useEffect(() => {
    const timer = setInterval(() => {
      if (onProgressUpdate) {
        onProgressUpdate();
      }
    }, 10000); // every 10 seconds

    return () => clearInterval(timer);
  }, [onProgressUpdate]);

  if (!videoUrl) {
    return <p>No video available</p>;
  }

  return (
    <div style={styles.container}>
      <video
        src={videoUrl}
        controls
        width="100%"
        height="400px"
        style={styles.video}
      />
    </div>
  );
};

export default VideoPlayer;


// ================= STYLES =================
const styles = {
  container: {
    width: '100%',
    marginTop: '20px',
  },
  video: {
    borderRadius: '10px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
  }
};