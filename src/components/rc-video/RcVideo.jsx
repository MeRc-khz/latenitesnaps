import './RcVideo.scss';
import React from 'react';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { usePeer } from '../../context/PeerContext';
import { useUi } from '../../context/UiContext';

export default function RcVideo() {
  const { smallVidRef, largeVidRef, disconnectMyPeer } = usePeer();
  const { closeVideo } = useUi();

  const handleClose = () => {
      disconnectMyPeer();
  };

  return (
    <div className="rc-video-container">
      <div className="center-video">
        <div className="close-button" >
          <IconButton onClick={handleClose} size="large" style={{width: 60, height: 60}}>
            <CloseIcon style={{color:'white', fontSize: 40}} />
          </IconButton>
        </div>
        <div className="large-vid-container">
          <video ref={largeVidRef} id="large-vid" autoPlay playsInline></video>
        </div>
        <div className="small-vid-container">
          <video ref={smallVidRef} id='small-vid' controls autoPlay playsInline muted></video>
        </div>
      </div>
    </div>
  );
}