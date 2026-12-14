"use client";

import NextImage, { type ImageProps } from "next/image";
import React, { forwardRef, useCallback, useState } from "react";

const SafeImage = forwardRef<HTMLImageElement | null, ImageProps>(
  function SafeImage({ src, unoptimized, onError, ...rest }, forwardedRef) {
    const [failedSrc, setFailedSrc] = useState<ImageProps["src"] | null>(null);

    const isUnoptimized = Boolean(
      unoptimized || (failedSrc !== null && failedSrc === src),
    );

    const setImgRef = useCallback(
      (node: HTMLImageElement | null) => {
        if (typeof forwardedRef === "function") {
          forwardedRef(node);
        } else if (forwardedRef) {
          forwardedRef.current = node;
        }

        // Catch fast 402/error responses from /_next/image that settled before hydration
        if (
          node &&
          !isUnoptimized &&
          Boolean(src) &&
          node.complete &&
          node.naturalWidth === 0 &&
          (node.currentSrc.includes("/_next/image") ||
            node.getAttribute("src")?.includes("/_next/image"))
        ) {
          queueMicrotask(() => {
            setFailedSrc(src);
          });
        }
      },
      [forwardedRef, isUnoptimized, src],
    );

    const handleError: React.ReactEventHandler<HTMLImageElement> = (e) => {
      if (!isUnoptimized) {
        setFailedSrc(src);
        return;
      }
      onError?.(e);
    };

    return (
      <NextImage
        {...rest}
        ref={setImgRef}
        src={src}
        unoptimized={isUnoptimized}
        onError={handleError}
      />
    );
  },
);

export type { ImageProps };
export default SafeImage;
