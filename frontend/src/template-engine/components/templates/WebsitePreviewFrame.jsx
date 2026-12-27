import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { PREVIEW_DEVICES } from './DeviceSwitcher';

/**
 * Renders preview content inside a genuine same-origin iframe so Tailwind CSS
 * responsive breakpoints (@media) evaluate accurately against 1440px, 768px, or 375px.
 */
export default function WebsitePreviewFrame({
  device = 'desktop',
  thumbnail = false,
  title = 'Website Live Preview',
  children,
}) {
  const iframeRef = useRef(null);
  const wrapperRef = useRef(null);
  const [mountNode, setMountNode] = useState(null);
  const [availableWidth, setAvailableWidth] = useState(1440);

  const targetWidth = thumbnail ? 1280 : PREVIEW_DEVICES[device]?.width || 1440;

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      setAvailableWidth(Math.max(1, entry.contentRect.width - (thumbnail ? 0 : 2)));
    });
    observer.observe(wrapperRef.current);
    return () => observer.disconnect();
  }, [thumbnail]);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return undefined;

    const setupIframeDocument = () => {
      const doc = iframe.contentDocument;
      if (!doc) return;

      doc.open();
      doc.write(
        '<!doctype html><html><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /></head><body style="margin:0;padding:0;overflow-x:hidden;"></body></html>'
      );
      doc.close();

      // Sync parent stylesheets & Google Fonts into the same-origin iframe
      const headNodes = document.querySelectorAll('link[rel="stylesheet"], style');
      headNodes.forEach((node) => {
        doc.head.appendChild(node.cloneNode(true));
      });

      const rootDiv = doc.createElement('div');
      rootDiv.id = 'preview-portal-root';
      rootDiv.className = 'm3-site';
      doc.body.appendChild(rootDiv);
      setMountNode(rootDiv);
    };

    setupIframeDocument();

    return () => {
      setMountNode(null);
    };
  }, []);

  const scale = availableWidth < targetWidth ? availableWidth / targetWidth : 1;
  const scaledWidth = Math.round(targetWidth * scale);

  return (
    <div ref={wrapperRef} className={thumbnail ? 'w-full pointer-events-none' : 'preview-checkerboard flex min-h-[calc(100vh-76px)] w-full justify-center overflow-x-hidden p-3 sm:p-6'}>
      <div
        className={thumbnail ? 'overflow-hidden' : 'relative overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-2xl'}
        style={{
          width: `${scaledWidth}px`,
          height: thumbnail ? scaledWidth * 0.52 : 'calc(100vh - 124px)',
        }}
      >
        <iframe
          ref={iframeRef}
          tabIndex={thumbnail ? -1 : undefined}
          aria-hidden={thumbnail || undefined}
          title={title}
          className="origin-top-left border-0 bg-white"
          style={{
            width: `${targetWidth}px`,
            height: `${100 / scale}%`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        />
        {mountNode ? createPortal(children, mountNode) : null}
      </div>
    </div>
  );
}
