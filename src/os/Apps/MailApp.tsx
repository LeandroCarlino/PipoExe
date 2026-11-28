import React, { useEffect, useState } from 'react';
import { RetroIcon } from '../../components/RetroIcons';
import { audioSynth } from '../../game/AudioSynth';
import { gameState } from '../../game/GameState';

export const MailApp: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('mail_vera');
  const [, setTick] = useState(0);

  useEffect(() => {
    const u1 = gameState.subscribe(() => setTick((t) => t + 1));
    gameState.markEmailRead('mail_vera');
    return () => {
      u1();
    };
  }, []);

  const gs = gameState.getState();
  const tm = gameState.t().mail;
  const visibleEmails = tm.emails.filter(
    (e) => !e.isForgedByPipo || (gs.pipoInstalled && gs.phase !== 'phase1_friendly')
  );
  const current =
    visibleEmails.find((e) => e.id === selectedId) ?? visibleEmails[0];

  const handleSelect = (id: string) => {
    audioSynth.playClick();
    setSelectedId(id);
    gameState.markEmailRead(id);
    if (id === 'mail_pipo_forged') {
      audioSynth.playMailDing();
    }
  };

  return (
    <div className="mail-app">
      <div className="mail-topbar">
        <RetroIcon kind="mail" size={18} />
        <strong>{tm.inboxTitle}</strong>
        <span className="mail-read-pill">
          {tm.readCount(gs.loreEmailsRead.length, 4)}
        </span>
      </div>

      <div className="mail-split">
        <aside className="mail-list">
          {visibleEmails.map((em) => {
            const isRead = gs.loreEmailsRead.includes(em.id);
            const active = current?.id === em.id;
            return (
              <button
                key={em.id}
                className={`mail-row ${active ? 'active' : ''} ${
                  em.isForgedByPipo ? 'mail-forged' : ''
                }`}
                onClick={() => handleSelect(em.id)}
              >
                <div className="mail-row-subject">
                  <span>{isRead || em.isForgedByPipo ? '✉' : '●'}</span>
                  <span>{em.subject}</span>
                </div>
                <div className="mail-row-meta">
                  <span>{em.date}</span>
                  {em.isForgedByPipo && (
                    <span className="forged-badge">{tm.forgedTag}</span>
                  )}
                </div>
              </button>
            );
          })}
        </aside>

        <section className="mail-reader">
          {current && (
            <>
              <div className="mail-headers">
                <div>
                  <strong>{tm.fromLabel}</strong> {current.from}
                </div>
                <div>
                  <strong>{tm.dateLabel}</strong> {current.date}
                </div>
                <div className="mail-subject-big">{current.subject}</div>
              </div>
              <pre className="mail-body">{current.body(gs.activePassword)}</pre>
            </>
          )}
        </section>
      </div>
    </div>
  );
};
