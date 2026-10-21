"use client";
import type { SuggestionListRef } from "@/shared/components/organisms/suggestion-render";
import type { hashtagResponse } from "@/shared/types/suggestions";
import type { SuggestionKeyDownProps, SuggestionProps } from "@tiptap/suggestion";
import { forwardRef, useImperativeHandle, useState } from "react";

type HashtagListProps = SuggestionProps<hashtagResponse>;

const HashtagList = forwardRef<SuggestionListRef, HashtagListProps>(({ items, command }, ref) => {
  const [selected, setSelected] = useState(0);
  const [prevItems, setPrevItems] = useState(items);
  if (items !== prevItems) {
    setPrevItems(items);
    setSelected(0);
  }

  const select = (index: number) => {
    const h = items[index];
    if (h) command({ id: h.id, label: h.name });
  };

  useImperativeHandle(ref, () => ({
    onKeyDown: ({ event }: SuggestionKeyDownProps) => {
      if (!items.length) return false;
      if (event.key === "ArrowUp") {
        setSelected((i) => (i + items.length - 1) % items.length);
        return true;
      }
      if (event.key === "ArrowDown") {
        setSelected((i) => (i + 1) % items.length);
        return true;
      }
      if (event.key === "Enter") {
        select(selected);
        return true;
      }
      return false;
    },
  }));

  return (
    <div className="hashtag-suggest flex flex-col rounded-md border bg-background p-1 shadow-md max-w-2xs">
      {items.map((h, index) => (
        <button
          key={h.id}
          type="button"
          title={`#${h.name}`}
          data-selected={index === selected}
          className="flex w-full items-center justify-between gap-x-5 rounded-sm px-2 py-1 text-left cursor-pointer
          hover:bg-accent hover:text-accent-foreground data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground"
          // Giữ focus trong editor, tránh mất selection trước khi command() chạy
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => select(index)}
        >
          <span className="min-w-0 truncate">#{h.name}</span>
          <span className="shrink-0 text-muted-foreground">{h.usageCount}</span>
        </button>
      ))}
    </div>
  );
});

HashtagList.displayName = "HashtagList";

export default HashtagList;
