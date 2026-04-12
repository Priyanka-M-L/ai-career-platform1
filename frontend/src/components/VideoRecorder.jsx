import React, { useState, useRef, useEffect } from 'react';
import './VideoRecorder.css';

const VideoRecorder = ({ onTranscription }) => {
  const [stream, setStream] = useState(null);
  const [recordingStatus, setRecordingStatus] = useState('inactive');
  const [error, setError] = useState(null);
  const [recordedUrl, setRecordedUrl] = useState(null);

  const liveVideoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (recordingStatus === 'recording') {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [recordingStatus]);

  const startWebcam = async () => {
    setError(null);
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100
        }
      });
      console.log("All Tracks:", mediaStream.getTracks());
      console.log("Audio Tracks:", mediaStream.getAudioTracks());
      console.log("Video Tracks:", mediaStream.getVideoTracks());
      setStream(mediaStream);
      if (liveVideoRef.current) {
        liveVideoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      handleError(err);
    }
  };

  const stopWebcam = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
      if (liveVideoRef.current) {
        liveVideoRef.current.srcObject = null;
      }
    }
  };

  const startRecording = () => {
    if (!stream) return;
    if (stream.getAudioTracks().length === 0) {
      setError("No microphone detected.");
      return;
    }

    setRecordedUrl(null);
    chunksRef.current = [];

    try {
      let options = {};
      if (MediaRecorder.isTypeSupported('video/webm;codecs=vp9,opus')) {
        options = { mimeType: 'video/webm;codecs=vp9,opus' };
      } else if (MediaRecorder.isTypeSupported('video/webm;codecs=vp8,opus')) {
        options = { mimeType: 'video/webm;codecs=vp8,opus' };
      } else {
        options = {};
      }

      const mediaRecorder = new MediaRecorder(stream, options);

      mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const blob = new Blob(chunksRef.current, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        setRecordedUrl(url);
        setRecordingStatus('inactive');

        // 🚀 SEND TO BACKEND
        await sendAudioToBackend(blob);
      };

      mediaRecorder.onerror = (e) => {
        setError('Recording interrupted: ' + e.error.message);
        setRecordingStatus('inactive');
      };

      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.start();
      setRecordingStatus('recording');
    } catch (err) {
      setError('Failed to start recording: ' + err.message);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
    }
  };

  // 🚀 NEW FUNCTION
  const sendAudioToBackend = async (blob) => {
    try {
      const formData = new FormData();
      formData.append("file", blob);

      const response = await fetch("http://127.0.0.1:8000/transcribe", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      // 🔥 Update answer field in parent
      if (onTranscription) {
        onTranscription(data.text);
      }

    } catch (err) {
      setError("Transcription failed");
    }
  };

  const handleError = (err) => {
    if (err.name === 'NotAllowedError') {
      setError('Camera/Microphone permission denied. Please allow access.');
    } else {
      setError('Media device error: ' + err.message);
    }
  };

  return (
    <div className="vr-container">
      <h2>Video Recorder</h2>

      {error && <p className="vr-error">{error}</p>}

      <video ref={liveVideoRef} autoPlay muted className="vr-video" />

      {recordedUrl && (
        <video src={recordedUrl} controls className="vr-video" />
      )}

      <div className="vr-controls">
        {!stream ? (
          <button onClick={startWebcam}>Enable Camera</button>
        ) : (
          <button onClick={stopWebcam}>Disable Camera</button>
        )}

        {stream && recordingStatus !== 'recording' && (
          <button onClick={startRecording}>Start Recording</button>
        )}

        {recordingStatus === 'recording' && (
          <button onClick={stopRecording}>Stop Recording</button>
        )}

        <button onClick={async () => {
          try {
            const testStream = await navigator.mediaDevices.getUserMedia({ audio: true });
            console.log("Mic working:", testStream.getAudioTracks());
            testStream.getTracks().forEach(track => track.stop());
          } catch (err) {
            console.error("Mic test failed:", err);
          }
        }}>Test Mic</button>
      </div>
    </div>
  );
};

export default VideoRecorder;