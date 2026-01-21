import './RcMain.scss';
import React from 'react';
import RcSideLink from '../../components/rc-side-link/RcSideLink.jsx';
import RcChat from '../../components/rc-chat/RcChat.jsx';
import RcContact from '../../components/rc-contact/RcContact.jsx';
import RcVideo from '../../components/rc-video/RcVideo.jsx';
import { useUi } from '../../context/UiContext';

export default function RcMain() {
    const { showVideo } = useUi();
    
    return (
        <main className="rc-main-container">             
            <RcSideLink />
            <RcChat />
            <RcContact />
            { showVideo && <RcVideo /> }
        </main>
    );
}