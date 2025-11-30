import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MessageCircle, X, Send, Phone, Mail } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {isOpen && (
        <Card 
          className="fixed bottom-24 right-6 z-40 w-80 shadow-xl animate-fade-in-up"
          data-testid="chat-widget-panel"
        >
          <div className="bg-primary text-primary-foreground p-4 rounded-t-lg flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">LightWeb Smart</p>
                <p className="text-xs opacity-80">We typically reply within minutes</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="text-primary-foreground hover:bg-primary-foreground/20"
              onClick={() => setIsOpen(false)}
              data-testid="button-close-chat"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
          <CardContent className="p-4">
            <div className="mb-4">
              <p className="text-sm mb-3">
                Hi there! How can we help you today? Choose your preferred way to connect:
              </p>
            </div>
            <div className="space-y-2">
              <a
                href="https://wa.me/2348140959191?text=Hi%2C%20I%27m%20interested%20in%20your%20web%20development%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Button 
                  variant="outline" 
                  className="w-full justify-start gap-3 h-auto py-3"
                  data-testid="button-chat-whatsapp"
                >
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <SiWhatsapp className="w-4 h-4 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="font-medium text-sm">WhatsApp</p>
                    <p className="text-xs text-muted-foreground">Instant messaging</p>
                  </div>
                </Button>
              </a>
              <a href="tel:+2348140959191" className="block">
                <Button 
                  variant="outline" 
                  className="w-full justify-start gap-3 h-auto py-3"
                  data-testid="button-chat-phone"
                >
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <Phone className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <div className="text-left">
                    <p className="font-medium text-sm">Call Us</p>
                    <p className="text-xs text-muted-foreground">+234 814 095 9191</p>
                  </div>
                </Button>
              </a>
              <a href="mailto:hello@lightwebsmart.com" className="block">
                <Button 
                  variant="outline" 
                  className="w-full justify-start gap-3 h-auto py-3"
                  data-testid="button-chat-email"
                >
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <Mail className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <div className="text-left">
                    <p className="font-medium text-sm">Email Us</p>
                    <p className="text-xs text-muted-foreground">hello@lightwebsmart.com</p>
                  </div>
                </Button>
              </a>
            </div>
            <div className="mt-4 pt-4 border-t text-center">
              <p className="text-xs text-muted-foreground">
                Available Mon-Fri, 9am-6pm EST
              </p>
            </div>
          </CardContent>
        </Card>
      )}
      <Button
        size="lg"
        className="fixed bottom-6 right-24 z-40 rounded-full w-14 h-14 shadow-lg"
        onClick={() => setIsOpen(!isOpen)}
        data-testid="button-chat-toggle"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6" />
        )}
      </Button>
    </>
  );
}
