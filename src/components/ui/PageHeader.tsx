import { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { cn } from './utils';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightElement?: ReactNode;
  dark?: boolean;
  sticky?: boolean;
  className?: string;
}

/**
 * Unified NurSalam mobile header with back button, Poppins title, optional subtitle, and right action slot.
 */
export function PageHeader({
  title,
  subtitle,
  showBack = true,
  onBack,
  rightElement,
  dark = false,
  sticky = true,
  className,
}: PageHeaderProps) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate(-1);
    }
  };

  return (
    <header
      className={cn(
        'w-full px-4 sm:px-6 pt-4 pb-3 z-30 transition-colors',
        sticky && 'sticky top-0 backdrop-blur-md',
        dark
          ? 'bg-emerald-deep/90 text-white border-b border-white/10'
          : 'bg-background-light/90 dark:bg-background-dark/90 text-[#0F1B17] dark:text-[#F0F5F2]',
        className
      )}
    >
      <div className="max-w-lg md:max-w-2xl lg:max-w-4xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          {showBack && (
            <button
              type="button"
              onClick={handleBack}
              aria-label="Kembali"
              className={cn(
                'size-[38px] rounded-[13px] flex items-center justify-center shrink-0 transition-transform active:scale-95',
                dark
                  ? 'bg-white/10 text-white hover:bg-white/15'
                  : 'bg-white dark:bg-card-dark text-[#0F1B17] dark:text-[#F0F5F2] border border-border-light dark:border-white/10 shadow-ns-soft hover:bg-surface-subtle'
              )}
            >
              <ChevronLeft className="size-4" strokeWidth={2.25} />
            </button>
          )}
          <div className="min-w-0">
            <h1 className="font-display font-bold text-[17px] leading-tight truncate">
              {title}
            </h1>
            {subtitle && (
              <p
                className={cn(
                  'text-[11px] leading-snug truncate mt-0.5',
                  dark ? 'text-[#D1E4DC]' : 'text-[#75857E] dark:text-[#8FB2A4]'
                )}
              >
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {rightElement && <div className="shrink-0 flex items-center">{rightElement}</div>}
      </div>
    </header>
  );
}
