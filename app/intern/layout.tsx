"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Separator } from '@/components/ui/separator';
import { RiArrowRightSLine, RiLoader4Line } from "@remixicon/react"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

const data = {
  navMain: [
    {
      title: "Protokolle", 
      url: "",
      items: [
        {
          title: "AV-Protokolle",
          url: "/intern/protokolle/av",
        },
        {
          title: "AC-Protokolle",
          url: "/intern/protokolle/ac",
        },
        {
          title: "DaC-Protokolle",
          url: "/intern/protokolle/dac",
        },
        {
          title: "CC-Protokolle",
          url: "/intern/protokolle/cc",
        },
      ],
    },
    {
      title: "Statuten",
      url: "",
      items: [
        {
          title: "Satzung",
          url: "/intern/statuten/satzung",
        },
        {
          title: "Vereinsordnung (VO)",
          url: "/intern/statuten/vereinsordnung",
        },
        {
          title: "Beschlussbuch",
          url: "/intern/statuten/beschlussbuch",
        },
        {
          title: "Fuxenfibel",
          url: "/intern/statuten/fuxenfibel",
        },
      ],
    }
  ],
}

function getBreadcrumb(pathname: string) {
  if (pathname.startsWith("/intern/protokolle")) {
    const type = pathname.split("/")[3]

    const titles: Record<string, string> = {
      av: "AV-Protokolle",
      ac: "AC-Protokolle",
      dac: "DaC-Protokolle",
      cc: "CC-Protokolle",
    }

    return {
      main: "Protokolle",
      current: titles[type] ?? "Protokolle",
    }
  }

  if (pathname.startsWith("/intern/statuten")) {
    const slug = pathname.split("/")[3]

    const titles: Record<string, string> = {
      satzung: "Satzung",
      vereinsordnung: "Vereinsordnung (VO)",
      beschlussbuch: "Beschlussbuch",
      fuxenfibel: "Fuxenfibel",
    }

    return {
      main: "Statuten",
      current: titles[slug] ?? "Statuten",
    }
  }

  return {
    main: "Intern",
    current: "Übersicht",
  }
}

export default function InternLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const breadcrumb = getBreadcrumb(pathname)
  const [pendingUrl, setPendingUrl] = React.useState<string | null>(null)

  React.useEffect(() => {
    setPendingUrl(null)
  }, [pathname])

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Link href="/intern">
            <div className="grid w-full grid-cols-[3.6fr_5.4fr] items-center gap-1 p-2">
              <Image
                src="/kleines_wappen_transparent.png"
                alt="Wappen Laetitia"
                width={56}
                height={56}
                className="h-auto w-full"
                sizes="(max-width: 768px) 40vw, 220px"
              />
              <Image
                src="/schrift-intern-cropped.svg"
                alt="Intern"
                width={70}
                height={14}
                className="h-auto w-full"
                sizes="(max-width: 768px) 50vw, 260px"
              />
            </div>
          </Link>
        </SidebarHeader>

        <Separator />

        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              {data.navMain.map((item) => {
                const isGroupActive = item.items.some((subItem) => pathname === subItem.url)

                return (
                  <SidebarMenuItem key={item.title}>
                    <div
                      className={`text-sm font-medium px-3 py-2 select-none text-muted-foreground rounded-md ${
                        isGroupActive ? 'bg-muted' : ''
                      }`}
                    >
                      {item.title}
                    </div>

                    <SidebarMenuSub>
                      {item.items.map((subItem) => {
                        const isActive = pathname === subItem.url
                        const isPending = pendingUrl === subItem.url && !isActive

                        return (
                          <SidebarMenuSubItem key={subItem.title}>
                            <SidebarMenuSubButton
                              asChild
                              isActive={isActive}
                            >
                              <Link
                                href={subItem.url}
                                onClick={() => {
                                  if (!isActive) {
                                    setPendingUrl(subItem.url)
                                  }
                                }}
                              >
                                <span className="inline-flex items-center gap-0.5">
                                  {isPending ? (
                                    <RiLoader4Line className="h-3 w-3 animate-spin text-muted-foreground" />
                                  ) : isActive ? (
                                    <RiArrowRightSLine className="h-3 w-3 text-muted-foreground" />
                                  ) : null}
                                  <span>{subItem.title}</span>
                                </span>
                              </Link>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        )
                      })}
                    </SidebarMenuSub>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>

        <SidebarRail />
      </Sidebar>

      <SidebarInset>
        <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-2 border-b bg-background px-4">
          <SidebarTrigger className="-ml-1" />

          <Separator
            orientation="vertical"
            className="mr-2 data-vertical:h-4 data-vertical:self-auto"
          />

          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                <span>{breadcrumb.main}</span>
              </BreadcrumbItem>

              <BreadcrumbSeparator className="hidden md:block" />

              <BreadcrumbItem>
                <BreadcrumbPage>{breadcrumb.current}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>

        <main className="flex flex-1 flex-col gap-4 p-4">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}