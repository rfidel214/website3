"use client";

import { ChevronDown, Zap, BarChart3, Users, Shield, Layers, GitBranch, Headphones, BookOpen, GraduationCap, FileText, Video, MessageCircle, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "./Logo";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import React from "react";

const productsItems = [
  {
    title: "Analytics",
    description: "Measure and optimize team performance with real-time insights.",
    icon: BarChart3,
  },
  {
    title: "Engagement",
    description: "Keep your team motivated with pulse surveys and feedback tools.",
    icon: Zap,
  },
  {
    title: "Team Management",
    description: "Organize and manage distributed teams effectively.",
    icon: Users,
  },
  {
    title: "Security",
    description: "Enterprise-grade security for your sensitive data.",
    icon: Shield,
  },
];

const servicesItems = [
  {
    title: "Implementation",
    description: "Get up and running quickly with our expert team.",
    icon: Layers,
  },
  {
    title: "Integration",
    description: "Connect with your existing tools and workflows.",
    icon: GitBranch,
  },
  {
    title: "Support",
    description: "24/7 dedicated support for enterprise customers.",
    icon: Headphones,
  },
];

const resourcesItems = [
  {
    title: "Documentation",
    description: "Guides and references for developers.",
    icon: BookOpen,
  },
  {
    title: "Academy",
    description: "Free courses to master remote team management.",
    icon: GraduationCap,
  },
  {
    title: "Blog",
    description: "Latest insights on remote work trends.",
    icon: FileText,
  },
  {
    title: "Webinars",
    description: "Live sessions with industry experts.",
    icon: Video,
  },
  {
    title: "Community",
    description: "Connect with other remote-first teams.",
    icon: MessageCircle,
  },
  {
    title: "Help Center",
    description: "FAQs and troubleshooting guides.",
    icon: HelpCircle,
  },
];

interface ListItemProps extends React.ComponentPropsWithoutRef<"a"> {
  title: string;
  icon?: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}

const ListItem = React.forwardRef<HTMLAnchorElement, ListItemProps>(
  ({ className, title, icon: Icon, children, ...props }, ref) => {
    return (
      <li>
        <NavigationMenuLink asChild>
          <a
            ref={ref}
            className={cn(
              "block select-none rounded-lg p-3 leading-none no-underline outline-none transition-colors hover:bg-brand-50 focus:bg-brand-50 group",
              className
            )}
            {...props}
          >
            <div className="flex items-start gap-3">
              {Icon && (
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-600 group-hover:bg-brand-200 transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
              )}
              <div className="flex flex-col gap-1">
                <div className="text-sm font-semibold leading-none text-brand-900">
                  {title}
                </div>
                <p className="line-clamp-2 text-sm leading-snug text-gray-500">
                  {children}
                </p>
              </div>
            </div>
          </a>
        </NavigationMenuLink>
      </li>
    );
  }
);
ListItem.displayName = "ListItem";

export default function Header() {
  return (
    <header className="bg-brand-50 h-20 w-full relative z-20">
      <div className="flex items-center justify-center h-full">
        <div className="flex items-center gap-4 max-w-[1280px] w-full px-8">
          {/* Logo and Navigation */}
          <div className="flex flex-1 items-center gap-5">
            <Logo />
            <NavigationMenu>
              <NavigationMenuList className="gap-0.5">
                {/* Products */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent hover:bg-brand-100 text-brand-900 font-semibold data-[state=open]:bg-brand-100">
                    Products
                    <ChevronDown className="w-4 h-4 ml-1 text-brand-500 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[500px] gap-2 p-4 md:grid-cols-2">
                      {productsItems.map((item) => (
                        <ListItem
                          key={item.title}
                          title={item.title}
                          icon={item.icon}
                          href="#"
                        >
                          {item.description}
                        </ListItem>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* Services */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent hover:bg-brand-100 text-brand-900 font-semibold data-[state=open]:bg-brand-100">
                    Services
                    <ChevronDown className="w-4 h-4 ml-1 text-brand-500 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-2 p-4">
                      {servicesItems.map((item) => (
                        <ListItem
                          key={item.title}
                          title={item.title}
                          icon={item.icon}
                          href="#"
                        >
                          {item.description}
                        </ListItem>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* Pricing */}
                <NavigationMenuItem>
                  <NavigationMenuLink
                    href="#pricing"
                    className="flex items-center px-3 py-2 rounded-lg hover:bg-brand-100 text-brand-900 font-semibold transition-colors"
                  >
                    Pricing
                  </NavigationMenuLink>
                </NavigationMenuItem>

                {/* Resources */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent hover:bg-brand-100 text-brand-900 font-semibold data-[state=open]:bg-brand-100">
                    Resources
                    <ChevronDown className="w-4 h-4 ml-1 text-brand-500 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[600px] gap-2 p-4 md:grid-cols-2">
                      {resourcesItems.map((item) => (
                        <ListItem
                          key={item.title}
                          title={item.title}
                          icon={item.icon}
                          href="#"
                        >
                          {item.description}
                        </ListItem>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* About */}
                <NavigationMenuItem>
                  <NavigationMenuLink
                    href="#about"
                    className="flex items-center px-3 py-2 rounded-lg hover:bg-brand-100 text-brand-900 font-semibold transition-colors"
                  >
                    About
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Auth Actions */}
          <div className="flex items-center gap-3">
            <Button variant="ghost" className="text-brand-700 font-semibold hover:bg-brand-100">
              Log in
            </Button>
            <Button className="bg-brand-600 hover:bg-brand-700 text-white font-semibold shadow-sm border-2 border-white/10">
              Sign up
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
