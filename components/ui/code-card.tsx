import { cn } from '@/lib/utils';

import { useCodeWriting } from '@animate-ui/react/primitives/code-block';

import { useHighlightedCode } from '@/hooks/use-highlighted-code';
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockActions,
  CodeBlockCopyButton,
  CodeBlockLine,
  CodeBlockTitle,
} from '@/components/ui/code-block';

import { FaRegFileCode } from 'react-icons/fa6';

import { HiArrowsPointingIn } from 'react-icons/hi2';

export default function CodeCard({
  filename,
  filetype,
  code,
  delay = 500,
  duration = 4000,
  codeWrite = false,
  exitFullScreen = false,
  extFullScreenAction = undefined,
}: {
  filename: string;
  filetype: string;
  code: string;
  delay?: number;
  duration?: number;
  codeWrite?: boolean;
  exitFullScreen?: boolean;
  extFullScreenAction?: () => void;
}) {
  const written = useCodeWriting<HTMLDivElement>(code, {
    delay: delay,
    duration: duration,
    inView: true,
    writing: codeWrite,
  });
  const { ref, writing, code: writtenCode } = written;
  const lines = useHighlightedCode(writtenCode, filetype);

  return (
    <CodeBlock ref={ref}>
      <CodeBlockHeader>
        <CodeBlockTitle>
          <FaRegFileCode />
          {filename}
        </CodeBlockTitle>
        <CodeBlockActions>
          <HiArrowsPointingIn
            className={cn(
              exitFullScreen ? "opacity-100! mr-2" : "opacity-0!"
            )}
            onClick={extFullScreenAction}
          />
          <CodeBlockCopyButton value={writtenCode} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent writing={writing} lineNumbers>
        {lines.map((line, index) => (
          <CodeBlockLine key={index}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  );
}
