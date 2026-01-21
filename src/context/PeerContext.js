import React, { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react';
import fb from '../service/firebase';
import { useUser } from './UserContext';
import { useUi } from './UiContext';
import { useAuth } from './AuthContext';

const PeerContext = createContext();

export const usePeer = () => useContext(PeerContext);

export const PeerProvider = ({ children }) => {
    const { currentUser } = useAuth();
    const { findCalleeByEmail, caller, setCaller, callee } = useUser();
    const { openVideo, closeVideo } = useUi();
    
    const smallVidRef = useRef(null);
    const largeVidRef = useRef(null);
    
    // We use a ref for the peer connection to avoid closure staleness issues in event handlers
    const peerRef = useRef(null);
    // Force update if needed, though usually we interact via side effects
    const [peerState, setPeerState] = useState(null); 
    
    const signalRef = fb.fbdb.child('signaling');

    const constraints = {
        mandatory: {
            'OfferToReceiveAudio': true,
            'OfferToReceiveVideo': true
        },
        'offerToReceiveAudio': true,
        'offerToReceiveVideo': true
    };

    const disconnectMyPeer = useCallback(() => {
        closeVideo();
        if (peerRef.current) {
             peerRef.current.close();
             peerRef.current = null;
             setPeerState(null);
        }
    }, [closeVideo]);

    const sendPeerMsg = useCallback((data) => {
        if (!currentUser) return;
        let recv = caller;
        if (!recv && callee) {
             // callee is { [uid]: profile }
             recv = Object.keys(callee)[0];
        }
        
        if (recv) {
            const msg = signalRef.push({
                sender: currentUser.uid,
                receiver: recv,
                message: data
            });
            msg.remove();
        }
    }, [currentUser, caller, callee]);

    const peerInit = useCallback(() => {
        if (peerRef.current && peerRef.current.signalingState !== 'closed') return peerRef.current;
        
        const newPeer = new RTCPeerConnection({'iceServers':[{'urls':'stun:stun.l.google.com:19302'}]});
        peerRef.current = newPeer;
        setPeerState(newPeer);
        
        newPeer.ontrack = (evt) => {
            if (evt.streams && evt.streams[0]) {
                 if(largeVidRef.current) largeVidRef.current.srcObject = evt.streams[0];
            }
        };

        newPeer.onicecandidate = (evt) => {
            if (evt.candidate) {
                sendPeerMsg(JSON.stringify({ 'ice': evt.candidate }));
            }
        };
        
        newPeer.oniceconnectionstatechange = () => {
             if(newPeer.iceConnectionState === 'disconnected' || newPeer.iceConnectionState === 'failed') {
                 disconnectMyPeer();
             }
        };

        return newPeer;
    }, [disconnectMyPeer, sendPeerMsg]);

    const getLocalVideoFeed = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({audio:true, video: {width: 1024, height: 576}});
            return stream;
        } catch (err) {
            console.error(err);
        }
    };
    
    const makePeerConnection = async (email) => {
        const pc = peerInit();
        
        try {
            await findCalleeByEmail(email);
            openVideo();
            const stream = await getLocalVideoFeed();
            if (smallVidRef.current) smallVidRef.current.srcObject = stream;
            
            stream.getTracks().forEach(track => pc.addTrack(track, stream));
            
            const offer = await pc.createOffer(constraints);
            await pc.setLocalDescription(offer);
            sendPeerMsg(JSON.stringify({ 'sdp': pc.localDescription }));
            
        } catch (err) {
            console.error(err);
        }
    };

    // Signal Listener
    useEffect(() => {
        const onChildAdded = signalRef.on('child_added', async (snapshot) => {
            if (!currentUser) return;
            let { message, receiver, sender } = snapshot.val();
            
            if (currentUser.uid !== receiver) return;
            
            message = JSON.parse(message);
            
            if (message.ice) {
                if (peerRef.current && peerRef.current.remoteDescription) {
                    peerRef.current.addIceCandidate(new RTCIceCandidate(message.ice))
                    .catch(e => console.error(e));
                }
            } else if (message.sdp && message.sdp.type === 'offer') {
                const pc = peerInit();
                setCaller(sender);
                
                await pc.setRemoteDescription(new RTCSessionDescription(message.sdp));
                openVideo();
                const stream = await getLocalVideoFeed();
                if (smallVidRef.current) smallVidRef.current.srcObject = stream;
                stream.getTracks().forEach(track => pc.addTrack(track, stream));
                
                const answer = await pc.createAnswer(constraints);
                await pc.setLocalDescription(answer);
                sendPeerMsg(JSON.stringify({ 'sdp': pc.localDescription }));
                
            } else if (message.sdp && message.sdp.type === 'answer') {
                 if (peerRef.current) {
                     await peerRef.current.setRemoteDescription(new RTCSessionDescription(message.sdp));
                 }
            }
        });
        
        return () => signalRef.off('child_added', onChildAdded);
    }, [currentUser, peerInit, getLocalVideoFeed, sendPeerMsg, setCaller, openVideo, constraints]);

    return (
        <PeerContext.Provider value={{
            makePeerConnection,
            disconnectMyPeer,
            smallVidRef,
            largeVidRef
        }}>
            {children}
        </PeerContext.Provider>
    );
};
