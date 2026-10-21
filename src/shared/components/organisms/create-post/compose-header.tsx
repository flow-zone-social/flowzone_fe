import { LoadingIcon } from "@/shared/components/atoms/icon/icon";
import { UserAvatar } from "@/shared/components/molecules/user-avatar";
import { Button } from "@/shared/components/ui/button";
import { cn } from "@/shared/lib/utils";

interface ComposeHeaderProps {
  avatar?: string | null;
  displayName?: string | null;
  submitting: boolean;
  onSubmit: () => void;
}

export function ComposeHeader({ avatar, displayName, submitting, onSubmit }: ComposeHeaderProps) {
  return (
    <div className="flex items-start justify-between px-4 pt-3">
      <div className="flex items-center gap-2">
        <UserAvatar
          src={avatar}
          displayName={displayName}
          className="size-9"
          fallbackClassName="text-[12px]"
        />
        <div className="flex flex-col justify-center">
          <span className="font-semibold">{displayName ?? ""}</span>
        </div>
      </div>

      <Button
        type="button"
        className={cn("btn-primary w-fit", submitting && "disable-btn")}
        onClick={onSubmit}
        disabled={submitting}
      >
        {submitting ? <LoadingIcon /> : "Đăng bài"}
      </Button>
    </div>
  );
}
