import { MediaLayoutType, MediaResponse, MediaType } from "@/shared/types/post";

// Đo kích thước thật của file local để PhotoGrid tính layout được
// (API tính sẵn ratio/layoutType, nhưng file chưa upload thì phải tự đo)
export const measureMedia = (file: File, url: string): Promise<MediaResponse> =>
  new Promise((resolve) => {
    const type = file.type.startsWith("video") ? MediaType.VIDEO : MediaType.IMAGE;
    const done = (width: number, height: number) => {
      const ratio = width > 0 && height > 0 ? width / height : 1;
      const layoutType =
        ratio >= 2
          ? MediaLayoutType.PANORAMA
          : ratio > 1.05
            ? MediaLayoutType.LANDSCAPE
            : ratio < 0.95
              ? MediaLayoutType.PORTRAIT
              : MediaLayoutType.SQUARE;
      resolve({ url, type, width, height, ratio, layoutType });
    };
    if (type === MediaType.VIDEO) {
      const video = document.createElement("video");
      video.onloadedmetadata = () => done(video.videoWidth, video.videoHeight);
      video.onerror = () => done(1, 1);
      video.src = url;
    } else {
      const img = new window.Image();
      img.onload = () => done(img.naturalWidth, img.naturalHeight);
      img.onerror = () => done(1, 1);
      img.src = url;
    }
  });
