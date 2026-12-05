import { useState } from 'react';

import { HiOutlineCheck, HiOutlineShare } from 'react-icons/hi2';

interface ShareButtonProps {
  title: string;
  text?: string;
  url: string;
  className: string;
}

export default function ShareButton({
  title,
  text = "",
  url,
  className,
}: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text,
          url,
        });
      } catch (error) {
        if ((error as Error).name !== 'AbortError') {
          console.error('Error sharing:', error);
        }
      }
    } else {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button onClick={handleShare} className={className}>
      {copied ? <HiOutlineCheck /> : <HiOutlineShare />}
    </button>
  );
}
