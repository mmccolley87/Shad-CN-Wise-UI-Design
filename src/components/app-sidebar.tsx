"use client"

import Image from "next/image"
import Link from "next/link"
import {
  Home,
  CreditCard,
  List,
  ArrowLeftRight,
  Users,
  BarChart3,
} from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import type { LucideIcon } from "lucide-react"

function SidebarNavItem({
  href,
  icon: Icon,
  label,
  isActive = false,
}: {
  href: string
  icon: LucideIcon
  label: string
  isActive?: boolean
}) {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild isActive={isActive} className="px-0">
        <Link href={href} className="flex items-center">
          <span className="inline-flex pl-4 pr-[8px]">
            <Icon className="size-4" />
          </span>
          <span>{label}</span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  )
}

/**
 * DESIGNER NOTE: Wise-style app sidebar (left navigation)
 * — Flat list only: Home, Cards, Transactions, Payments, Recipients, Insights (no sub-navigation).
 * — To restyle: edit className on Sidebar, or override --sidebar-* in globals.css
 */
export function AppSidebar() {
  return (
    <Sidebar className="top-16 bottom-0 h-auto left-9">
      <SidebarContent>
        <SidebarHeader className="flex items-center justify-center p-0 pt-4 pb-10">
          <Image
            src="/assets/logos/wise-logo-dark-green.png"
            alt="Wise"
            width={106}
            height={24}
            className="block dark:hidden"
            priority
          />
          <Image
            src="/assets/logos/wise-logo-light-green.png"
            alt="Wise"
            width={106}
            height={24}
            className="hidden dark:block"
            priority
          />
        </SidebarHeader>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarNavItem href="/" icon={Home} label="Home" isActive />
              <SidebarNavItem href="/" icon={CreditCard} label="Cards" />
              <SidebarNavItem href="/" icon={List} label="Transactions" />
              <SidebarNavItem href="/" icon={ArrowLeftRight} label="Payments" />
              <SidebarNavItem href="/" icon={Users} label="Recipients" />
              <SidebarNavItem href="/" icon={BarChart3} label="Insights" />
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
