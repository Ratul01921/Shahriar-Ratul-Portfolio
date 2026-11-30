import React from "react";

export function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: "inline-block", verticalAlign: "middle" }}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function LinkedinIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: "inline-block", verticalAlign: "middle" }}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" rx="1" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function ShopifyIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      style={{ display: "inline-block", verticalAlign: "middle" }}
    >
      <path d="M15.337 2.012a.668.668 0 0 0-.616.425l-1.042 2.735a3.42 3.42 0 0 0-1.428-.317c-2.372 0-3.415 1.83-3.415 3.393 0 1.956 1.624 2.85 2.68 3.535.845.548 1.343.87 1.343 1.542 0 .548-.425 1.07-1.428 1.07a3.02 3.02 0 0 1-1.921-.715l-.64 1.86a4.84 4.84 0 0 0 2.673.743c2.585 0 3.59-1.852 3.59-3.568 0-1.96-1.572-2.793-2.612-3.473-.85-.558-1.385-.907-1.385-1.558 0-.46.368-.96 1.258-.96.65 0 1.25.19 1.76.54l.972-2.548a.669.669 0 0 0-.258-.871l-1.908-1.281zm4.12 3.86a.667.667 0 0 0-.583-.147l-1.298.34a6.45 6.45 0 0 0-.463-.984l.973-2.551a.667.667 0 0 0-.317-.852l-2.025-1.018a.67.67 0 0 0-.68.077l-1.442 1.156A6.29 6.29 0 0 0 12.25 1.5c-3.456 0-5.415 2.535-5.415 4.962 0 .408.06.8.17 1.173L3.84 8.76a.668.668 0 0 0-.376.536l-1.43 12.87a.667.667 0 0 0 .592.738l12.4 1.378a.667.667 0 0 0 .53-.16l6.634-5.97a.668.668 0 0 0 .22-.497L20.15 6.368a.67.67 0 0 0-.693-.496z" />
    </svg>
  );
}

export function NextJsIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      style={{ display: "inline-block", verticalAlign: "middle" }}
    >
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.836 17.657l-6.326-8.988v8.988H9.69V6.343h1.82l6.326 8.988V6.343h1.82v11.314h-1.82z" />
    </svg>
  );
}

export function ReactIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      style={{ display: "inline-block", verticalAlign: "middle" }}
    >
      <circle cx="12" cy="12" r="2.2" />
      <path
        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
        opacity="0.3"
      />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" fill="none" stroke="currentColor" strokeWidth="1.2" transform="rotate(30 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" fill="none" stroke="currentColor" strokeWidth="1.2" transform="rotate(90 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" fill="none" stroke="currentColor" strokeWidth="1.2" transform="rotate(150 12 12)" />
    </svg>
  );
}

export function MongoDbIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      style={{ display: "inline-block", verticalAlign: "middle" }}
    >
      <path d="M12 0C11.5 1.5 7 9.5 7 14c0 3.5 2.5 6.5 5 7.5 2.5-1 5-4 5-7.5 0-4.5-4.5-12.5-5-14zm0 20.5c-1.8-.8-3.5-3-3.5-6.5 0-3.2 3.1-8.7 3.5-10.4.4 1.7 3.5 7.2 3.5 10.4 0 3.5-1.7 5.7-3.5 6.5z" />
    </svg>
  );
}

export const MongoIcon = MongoDbIcon;

export function ExpressIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22 6.5l-6.5 11h-3.2l3-5.2-4.3-5.8h3.3l2.6 3.8 2.6-3.8H22zm-12.4 0L6.5 12 9.7 17.5H6.5l-2-3.5-2 3.5H0l4.3-7.5L0 6.5h2.5l2 3.5 2-3.5h3.1z" />
    </svg>
  );
}

export function TypeScriptIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <rect width="24" height="24" rx="4" fill="#3178C6" />
      <path d="M11.5 8.5H6.5v2h1.5v7h2v-7h1.5v-2zM18.5 12.5c-.3-.4-.8-.7-1.4-.9l-.8-.3c-.4-.2-.6-.4-.6-.7 0-.3.2-.5.6-.5.4 0 .8.2 1.1.5l1.2-1.3c-.6-.6-1.4-.9-2.3-.9-1.5 0-2.5 1-2.5 2.3 0 .9.5 1.6 1.4 2l.8.3c.5.2.7.4.7.7 0 .4-.3.6-.8.6-.6 0-1.1-.3-1.5-.8l-1.3 1.2c.7.9 1.7 1.3 2.8 1.3 1.6 0 2.7-1 2.7-2.4 0-.8-.4-1.5-1.2-1.9z" fill="#FFFFFF" />
    </svg>
  );
}

export function JavaScriptIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <rect width="24" height="24" rx="4" fill="#F7DF1E" />
      <path d="M8.5 16.5c0 .9-.5 1.5-1.4 1.5-.7 0-1.2-.4-1.4-.8l-1.2.9c.5.9 1.4 1.5 2.6 1.5 2 0 3.2-1.1 3.2-3.1V8.5H8.5v8zM18.5 12.5c-.3-.4-.8-.7-1.4-.9l-.8-.3c-.4-.2-.6-.4-.6-.7 0-.3.2-.5.6-.5.4 0 .8.2 1.1.5l1.2-1.3c-.6-.6-1.4-.9-2.3-.9-1.5 0-2.5 1-2.5 2.3 0 .9.5 1.6 1.4 2l.8.3c.5.2.7.4.7.7 0 .4-.3.6-.8.6-.6 0-1.1-.3-1.5-.8l-1.3 1.2c.7.9 1.7 1.3 2.8 1.3 1.6 0 2.7-1 2.7-2.4 0-.8-.4-1.5-1.2-1.9z" fill="#000000" />
    </svg>
  );
}

export function TailwindIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" />
    </svg>
  );
}

export function NodeIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l9 5.2v10.4L12 22.8 3 17.6V7.2L12 2zm0 2.3L5 8.4v7.3l7 4 7-4V8.4l-7-4.1z" />
    </svg>
  );
}

export function FirebaseIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M4.6 17.9L7.3 2.7c.1-.5.7-.7 1.1-.3l3.7 6.9-7.5 8.6zm14.8 0L14.7 9.8l-2.4-4.5c-.2-.4-.8-.4-1 0L3.8 19.4l7.6 4.3c.4.2.8.2 1.2 0l6.8-5.8z" />
    </svg>
  );
}

export function GitIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M21.6 10.9L13.1 2.4c-.6-.6-1.5-.6-2.1 0l-2.1 2.1 2.7 2.7c.6-.2 1.3-.1 1.8.4.5.5.7 1.2.5 1.8l2.6 2.6c.6-.2 1.3-.1 1.8.4.8.8.8 2.1 0 2.9-.8.8-2.1.8-2.9 0-.6-.6-.7-1.4-.4-2.1l-2.4-2.4v5.3c.2.2.4.5.4.8 0 .8-.7 1.5-1.5 1.5s-1.5-.7-1.5-1.5c0-.6.4-1.2 1-1.4V8.8c-.6-.2-1-.8-1-1.4 0-.6.4-1.2 1-1.4L6.8 3.3 2.4 7.7c-.6.6-.6 1.5 0 2.1l8.5 8.5c.6.6 1.5.6 2.1 0l8.6-8.6c.6-.6.6-1.5 0-2.1z" />
    </svg>
  );
}

export function ReduxIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M15.7 5.5a4.7 4.7 0 0 0-4.5 3.3 5.4 5.4 0 0 0-4.6 3 4.8 4.8 0 0 0-3.3 4.5 4.9 4.9 0 0 0 4.8 4.7h11.2a4.8 4.8 0 0 0 4.8-4.7 4.8 4.8 0 0 0-3.6-4.6 4.7 4.7 0 0 0-4.8-4.2z" />
    </svg>
  );
}

export function FigmaIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 12a3 3 0 1 1 6 0 3 3 0 0 1-6 0zm-6 6a3 3 0 0 1 3-3h3v3a3 3 0 0 1-6 0zm0-6a3 3 0 0 1 3-3h3v6H9a3 3 0 0 1-3-3zm0-6a3 3 0 0 1 3-3h3v6H9a3 3 0 0 1-3-3zm6-3h3a3 3 0 0 1 0 6h-3V3z" />
    </svg>
  );
}
