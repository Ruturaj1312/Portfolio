import { Button } from 'antd';
import { Download } from 'lucide-react';
import { personalData } from '../../data/personalData';

export function ResumeButton({
  variant = 'default',
  size = 'middle',
  label = 'Resume',
  className = '',
  block = false,
}) {
  const isPrimary = variant === 'primary';

  return (
    <Button
      type={isPrimary ? 'primary' : 'default'}
      size={size}
      block={block}
      href={personalData.resumePath}
      download={personalData.resumeFileName}
      icon={<Download className="h-4 w-4" />}
      className={`!inline-flex !items-center !justify-center !gap-2 !rounded-xl !font-medium !transition-all !duration-200 ${
        isPrimary
          ? '!border-0 !bg-gradient-to-r !from-[#3B82F6] !to-[#06B6D4] !text-white !shadow-md hover:!opacity-95'
          : '!border-[var(--border-subtle)] !bg-[var(--bg-surface)] !text-[var(--text-primary)] hover:!border-[var(--border-accent)] hover:!text-[var(--accent-primary)]'
      } ${className}`}
    >
      {label}
    </Button>
  );
}
