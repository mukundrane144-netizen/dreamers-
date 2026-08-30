'use client';

import { useHomePageImagePreloader } from '@/hooks/usePageImagePreloader';

export function ImagePreloader() {
  const { loading } = useHomePageImagePreloader();

  if (!loading) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[#0D0D11] z-[9999]">
      <div className="w-180 h-180">
        <svg
          fill="none"
          height="100%"
          width="100%"
          viewBox="0 0 1920 1080"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs />
          <g opacity="0.25" id="Shape Layer 1">
            <animate
              repeatCount="indefinite"
              attributeName="opacity"
              dur="1.35s"
              begin="0s"
              fill="freeze"
              values="0.25; 1; 0.25; 0.25"
              keyTimes="0; 0.17284; 0.37037; 1"
              keySplines="0.333 0 0.667 1; 0.333 0 0.667 1; 0 0 1 1"
              calcMode="spline"
            />
            <g transform="translate(782,540)">
              <animateTransform
                repeatCount="indefinite"
                type="translate"
                attributeName="transform"
                dur="1.35s"
                begin="0s"
                calcMode="spline"
                values="782 540; 782 500; 782 540; 782 540"
                keyTimes="0; 0.17284; 0.37037; 1"
                keySplines="0.333 0 0.667 1; 0.333 0 0.667 1; 0 0 1 1"
                fill="freeze"
              />
              <g transform="scale(0.5,0.5)">
                <animateTransform
                  repeatCount="indefinite"
                  type="scale"
                  attributeName="transform"
                  dur="1.35s"
                  begin="0s"
                  calcMode="spline"
                  values="0.5 0.5; 0.75 0.75; 0.5 0.5; 0.5 0.5"
                  keyTimes="0; 0.17284; 0.37037; 1"
                  keySplines="0.333 0 0.667 1; 0.333 0 0.667 1; 0 0 1 1"
                  fill="freeze"
                />
                <g transform="translate(284,-92)">
                  <ellipse ry="60" rx="60" cy="0" cx="0" fill="#F7F2E6" fillOpacity="1" />
                </g>
              </g>
            </g>
          </g>
          <g opacity="0.25" id="Shape Layer 2">
            <animate
              repeatCount="indefinite"
              attributeName="opacity"
              dur="1.35s"
              begin="0s"
              fill="freeze"
              values="0.25; 0.25; 1; 0.25; 0.25"
              keyTimes="0; 0.111111; 0.283951; 0.481481; 1"
              keySplines="0 0 1 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0 0 1 1"
              calcMode="spline"
            />
            <g transform="translate(902,540)">
              <animateTransform
                repeatCount="indefinite"
                type="translate"
                attributeName="transform"
                dur="1.35s"
                begin="0s"
                calcMode="spline"
                values="902 540; 902 540; 902 500; 902 540; 902 540"
                keyTimes="0; 0.111111; 0.283951; 0.481481; 1"
                keySplines="0 0 1 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0 0 1 1"
                fill="freeze"
              />
              <g transform="scale(0.5,0.5)">
                <animateTransform
                  repeatCount="indefinite"
                  type="scale"
                  attributeName="transform"
                  dur="1.35s"
                  begin="0s"
                  calcMode="spline"
                  values="0.5 0.5; 0.5 0.5; 0.75 0.75; 0.5 0.5; 0.5 0.5"
                  keyTimes="0; 0.111111; 0.283951; 0.481481; 1"
                  keySplines="0 0 1 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0 0 1 1"
                  fill="freeze"
                />
                <g transform="translate(284,-92)">
                  <ellipse ry="60" rx="60" cy="0" cx="0" fill="#F7F2E6" fillOpacity="1" />
                </g>
              </g>
            </g>
          </g>
          <g opacity="0.25" id="Shape Layer 3">
            <animate
              repeatCount="indefinite"
              attributeName="opacity"
              dur="1.35s"
              begin="0s"
              fill="freeze"
              values="0.25; 0.25; 1; 0.25; 0.25"
              keyTimes="0; 0.209877; 0.382716; 0.580247; 1"
              keySplines="0 0 1 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0 0 1 1"
              calcMode="spline"
            />
            <g transform="translate(1022,540)">
              <animateTransform
                repeatCount="indefinite"
                type="translate"
                attributeName="transform"
                dur="1.35s"
                begin="0s"
                calcMode="spline"
                values="1022 540; 1022 540; 1022 500; 1022 540; 1022 540"
                keyTimes="0; 0.209876; 0.382716; 0.580247; 1"
                keySplines="0 0 1 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0 0 1 1"
                fill="freeze"
              />
              <g transform="scale(0.5,0.5)">
                <animateTransform
                  repeatCount="indefinite"
                  type="scale"
                  attributeName="transform"
                  dur="1.35s"
                  begin="0s"
                  calcMode="spline"
                  values="0.5 0.5; 0.5 0.5; 0.75 0.75; 0.5 0.5; 0.5 0.5"
                  keyTimes="0; 0.209876; 0.382716; 0.580247; 1"
                  keySplines="0 0 1 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0 0 1 1"
                  fill="freeze"
                />
                <g transform="translate(284,-92)">
                  <ellipse ry="60" rx="60" cy="0" cx="0" fill="#F7F2E6" fillOpacity="1" />
                </g>
              </g>
            </g>
          </g>
          <g opacity="0.25" id="Shape Layer 4">
            <animate
              repeatCount="indefinite"
              attributeName="opacity"
              dur="1.35s"
              begin="0s"
              fill="freeze"
              values="0.25; 0.25; 1; 0.25; 0.25"
              keyTimes="0; 0.308642; 0.481482; 0.679012; 1"
              keySplines="0 0 1 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0 0 1 1"
              calcMode="spline"
            />
            <g transform="translate(1142,540)">
              <animateTransform
                repeatCount="indefinite"
                type="translate"
                attributeName="transform"
                dur="1.35s"
                begin="0s"
                calcMode="spline"
                values="1142 540; 1142 540; 1142 500; 1142 540; 1142 540"
                keyTimes="0; 0.308642; 0.481482; 0.679013; 1"
                keySplines="0 0 1 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0 0 1 1"
                fill="freeze"
              />
              <g transform="scale(0.5,0.5)">
                <animateTransform
                  repeatCount="indefinite"
                  type="scale"
                  attributeName="transform"
                  dur="1.35s"
                  begin="0s"
                  calcMode="spline"
                  values="0.5 0.5; 0.5 0.5; 0.75 0.75; 0.5 0.5; 0.5 0.5"
                  keyTimes="0; 0.308642; 0.481482; 0.679013; 1"
                  keySplines="0 0 1 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0 0 1 1"
                  fill="freeze"
                />
                <g transform="translate(284,-92)">
                  <ellipse ry="60" rx="60" cy="0" cx="0" fill="#F7F2E6" fillOpacity="1" />
                </g>
              </g>
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
