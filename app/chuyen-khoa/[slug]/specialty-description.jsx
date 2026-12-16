"use client";

import { useEffect, useRef } from "react";
import DOMPurify from "dompurify";

export default function SpecialtyDescription({ content }) {
  const hasHtml = /<\/?[a-z][^>]*>/i.test(content);
  const paragraphs = content
    .split(/\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
  const contentRef = useRef(null);

  useEffect(() => {
    if (hasHtml && contentRef.current) {
      contentRef.current.innerHTML = DOMPurify.sanitize(content, {
        USE_PROFILES: { html: true },
      });
    }
  }, [content, hasHtml]);

  if (!paragraphs.length) return <p>Thông tin đang được cập nhật.</p>;

  return hasHtml ? (
    <div className="article-body" ref={contentRef} />
  ) : (
    <div className="article-body">
      {paragraphs.map((paragraph, index) => <p key={`${index}-${paragraph.slice(0, 20)}`}>{paragraph}</p>)}
    </div>
  );
}
