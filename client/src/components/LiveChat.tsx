import { useEffect } from "react";

declare global {
  interface Window {
    Tawk_API?: {
      toggle?: () => void;
      minimize?: () => void;
      maximize?: () => void;
      hideWidget?: () => void;
      showWidget?: () => void;
      popup?: () => void;
      getWindowType?: () => string;
      getStatus?: () => string;
      isChatMinimized?: () => boolean;
      isChatMaximized?: () => boolean;
      isChatOngoing?: () => boolean;
      isVisitorEngaged?: () => boolean;
      onLoaded?: () => void;
      onBeforeLoaded?: () => void;
      onStatusChange?: (status: string) => void;
      onChatMaximized?: () => void;
      onChatMinimized?: () => void;
      onChatHidden?: () => void;
      onChatStarted?: () => void;
      onChatEnded?: () => void;
      visitor?: {
        name?: string;
        email?: string;
        hash?: string;
      };
      setAttributes?: (attributes: Record<string, string>, callback?: (error?: Error) => void) => void;
      addEvent?: (event: string, metadata?: Record<string, string>, callback?: (error?: Error) => void) => void;
      addTags?: (tags: string[], callback?: (error?: Error) => void) => void;
      removeTags?: (tags: string[], callback?: (error?: Error) => void) => void;
    };
    Tawk_LoadStart?: Date;
  }
}

interface LiveChatProps {
  propertyId?: string;
  widgetId?: string;
}

export function LiveChat({ propertyId, widgetId }: LiveChatProps) {
  useEffect(() => {
    if (!propertyId || !widgetId) {
      return;
    }

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://embed.tawk.to/${propertyId}/${widgetId}`;
    script.charset = "UTF-8";
    script.setAttribute("crossorigin", "*");

    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();

    window.Tawk_API.onLoaded = function() {
      console.log("Tawk.to chat widget loaded");
    };

    document.body.appendChild(script);

    return () => {
      const existingScript = document.querySelector(`script[src*="embed.tawk.to"]`);
      if (existingScript) {
        existingScript.remove();
      }
      const iframe = document.querySelector('iframe[title="chat widget"]');
      if (iframe) {
        iframe.remove();
      }
      delete window.Tawk_API;
      delete window.Tawk_LoadStart;
    };
  }, [propertyId, widgetId]);

  return null;
}

export function LiveChatPlaceholder() {
  return (
    <div 
      className="fixed bottom-24 right-6 z-40 bg-card border border-border rounded-lg shadow-lg p-4 max-w-xs animate-fade-in"
      data-testid="live-chat-placeholder"
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shrink-0">
          <svg
            className="w-5 h-5 text-primary-foreground"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        </div>
        <div>
          <p className="font-medium text-sm mb-1">Need help?</p>
          <p className="text-muted-foreground text-xs">
            Live chat coming soon! In the meantime, reach us via WhatsApp or our contact form.
          </p>
        </div>
      </div>
    </div>
  );
}
