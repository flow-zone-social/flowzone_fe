import { ArrowLeftIcon } from "@/shared/components/atoms/icon/icon";
import { Image } from "@/shared/components/atoms/image";
import { Button } from "@/shared/components/ui/button";
import type { MediaResponse } from "@/shared/types/post";
import { X } from "lucide-react";

interface EditMediaStepProps {
  media: MediaResponse[];
  onRemove: (index: number) => void;
  onBack: () => void;
}

export function EditMediaStep({ media, onRemove, onBack }: EditMediaStepProps) {
  return (
    <div className="relative flex-col pt-11 sm:h-full sm:max-h-[90dvh]">
      <div className="flex-grow overflow-y-auto scrollable-div space-y-2">
        {media.map((item, index) => (
          <div key={item.url} className="relative overflow-hidden">
            <Image
              src={item.url}
              type={item.type}
              alt="Bài đăng"
              width={0}
              height={0}
              sizes="90vw"
              className="size-full object-cover object-center"
            />
            <Button
              type="button"
              className="btn-secondary absolute right-2 top-2 w-fit aspect-square p-1"
              onClick={() => onRemove(index)}
            >
              <X />
            </Button>
          </div>
        ))}
      </div>

      <div className="absolute top-0 grid p-3 pt-14">
        <Button
          type="button"
          onClick={onBack}
          className="btn-secondary box-border w-fit border py-1 ps-2 pe-4 shadow-xl"
        >
          <ArrowLeftIcon /> Quay lại
        </Button>
      </div>
    </div>
  );
}
