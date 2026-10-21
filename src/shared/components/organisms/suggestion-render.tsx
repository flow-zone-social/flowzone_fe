import { ReactRenderer } from "@tiptap/react";
import type { SuggestionKeyDownProps, SuggestionOptions, SuggestionProps } from "@tiptap/suggestion";
import type { ComponentType } from "react";

export interface SuggestionListRef {
  onKeyDown: (props: SuggestionKeyDownProps) => boolean;
}

type SuggestionRender<T> = NonNullable<SuggestionOptions<T>["render"]>;

// Radix Dialog đặt `pointer-events: none` lên <body> — popup gắn ngoài dialog sẽ không click được
// (click xuyên xuống phần tử bên dưới). Vì vậy gắn popup vào dialog chứa editor nếu có.
const getPopupHost = (editorDom: HTMLElement) =>
  editorDom.closest<HTMLElement>('[role="dialog"]') ?? document.body;

export function createSuggestionRender<T>(
  ListComponent: ComponentType<SuggestionProps<T>>,
): SuggestionRender<T> {
  return () => {
    let component: ReactRenderer<SuggestionListRef, SuggestionProps<T>> | null = null;
    let unmount: (() => void) | null = null;

    return {
      onStart: (props) => {
        component = new ReactRenderer(ListComponent, { props, editor: props.editor });
        component.element.style.zIndex = "60";
        getPopupHost(props.editor.view.dom).appendChild(component.element);
        // mount() lo định vị (Floating UI), tự cập nhật khi cuộn/resize và đóng khi click ra ngoài
        unmount = props.mount(component.element);
      },
      onUpdate: (props) => {
        component?.updateProps(props);
      },
      onKeyDown: (props) => component?.ref?.onKeyDown(props) ?? false,
      onExit: () => {
        unmount?.();
        component?.element.remove();
        component?.destroy();
        unmount = null;
        component = null;
      },
    };
  };
}
