import React, { useEffect, useRef, useState } from 'react';
import { audioSynth } from '../../game/AudioSynth';
import { gameState } from '../../game/GameState';
import { pipoAI } from '../../game/PipoAI';

interface ChatLine {
  id: number;
  text: string;
  tone?: 'sys' | 'user' | 'tech' | 'pipo' | 'err';
}

export const ChatApp: React.FC = () => {
  const [status, setStatus] = useState<'disconnected' | 'dialing' | 'connected'>('disconnected');
  const [lines, setLines] = useState<ChatLine[]>(() => [
    { id: 1, text: gameState.t().chat.welcomeLog, tone: 'sys' },
  ]);
  const nextId = useRef(10);
  const bottomRef = useRef<HTMLDivElement>(null);
  const [, setTick] = useState(0);

  useEffect(() => {
    const u1 = gameState.subscribe(() => setTick((t) => t + 1));
    return () => {
      u1();
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  // Pipo can occasionally sever the 56k modem in Phase 3/4 when unfrozen
  useEffect(() => {
    if (status !== 'connected') return;
    const iv = window.setInterval(() => {
      const gs = gameState.getState();
      if (
        gs.pipoInstalled &&
        !gameState.isFrozen() &&
        !gs.paused &&
        (gs.phase === 'phase3_panic' || gs.phase === 'phase4_boss') &&
        Math.random() < 0.28
      ) {
        audioSynth.playError();
        setStatus('disconnected');
        setLines((prev) => [
          ...prev,
          { id: nextId.current++, text: gameState.t().chat.cutLog, tone: 'err' },
        ]);
        pipoAI.say(gameState.t().chat.pipoCutSay, 'angry', 4200);
      }
    }, 6500);
    return () => window.clearInterval(iv);
  }, [status]);

  const tc = gameState.t().chat;

  const push = (text: string, tone: ChatLine['tone']) => {
    setLines((prev) => [...prev.slice(-60), { id: nextId.current++, text, tone }]);
  };

  const handleConnect = () => {
    if (status === 'dialing') return;
    audioSynth.playModem56k();
    setStatus('dialing');
    window.setTimeout(() => {
      setStatus('connected');
      push(gameState.t().chat.connectedLog, 'sys');
      pipoAI.onChatConnected();
    }, 1250);
  };

  const askTech = (topic: 'martin' | 'save' | 'hint') => {
    if (status !== 'connected') return;
    audioSynth.playClick();
    const tNow = gameState.t().chat;
    const question =
      topic === 'martin' ? tNow.askMartin : topic === 'save' ? tNow.askSave : tNow.askHint;
    push(`${tNow.userPrefix} ${question}`, 'user');

    window.setTimeout(() => {
      const gs = gameState.getState();
      const tc2 = gameState.t().chat;
      const shouldSpoof =
        gs.pipoInstalled &&
        !gameState.isFrozen() &&
        gs.phase !== 'phase1_friendly' &&
        Math.random() < 0.35;

      if (shouldSpoof) {
        audioSynth.playError();
        const spoofs = tc2.pipoSpoofLines;
        push(spoofs[Math.floor(Math.random() * spoofs.length)], 'pipo');
        return;
      }

      audioSynth.playMailDing();
      if (topic === 'martin') push(tc2.techMartinReply, 'tech');
      else if (topic === 'save') push(tc2.techSaveReply, 'tech');
      else push(tc2.techHintReply(gs.activePassword), 'tech');
    }, 520);
  };

  return (
    <div className="chat-app">
      <div className="chat-topbar">
        <span className={`chat-status-dot status-${status}`}>
          {status === 'disconnected'
            ? tc.statusDisconnected
            : status === 'dialing'
            ? tc.statusDialing
            : tc.statusConnected}
        </span>
        {status !== 'connected' && (
          <button
            className="win98-btn"
            disabled={status === 'dialing'}
            onClick={handleConnect}
          >
            {lines.length > 1 ? tc.reconnectBtn : tc.connectBtn}
          </button>
        )}
      </div>

      <div className="chat-log">
        {lines.map((l) => (
          <div key={l.id} className={`chat-line tone-${l.tone ?? 'sys'}`}>
            {l.text}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="chat-actions">
        <button
          className="win98-btn"
          disabled={status !== 'connected'}
          onClick={() => askTech('martin')}
        >
          {tc.askMartin}
        </button>
        <button
          className="win98-btn"
          disabled={status !== 'connected'}
          onClick={() => askTech('save')}
        >
          {tc.askSave}
        </button>
        <button
          className="win98-btn"
          disabled={status !== 'connected'}
          onClick={() => askTech('hint')}
        >
          {tc.askHint}
        </button>
      </div>
    </div>
  );
};
