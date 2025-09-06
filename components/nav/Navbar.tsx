"use client"

import Link from "next/link";
import { navItems } from "@/lib/constants";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { Button } from "@/components/ui/button"
import { ShoppingBag, Search, Menu, User, Package, MapPin, Settings, LogOut, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false)

  return (
    <nav className='fixed top-0 z-50 w-full bg-transparent text-white'>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-light tracking-wide hover:text-neutral-200 transition-colors">
              AZZURA
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <NavigationMenu>
              <NavigationMenuList>
                {navItems.map((item) => (
                  <NavigationMenuItem key={item.link}>
                    <NavigationMenuLink asChild>
                      <Link href={item.link} className={cn(navigationMenuTriggerStyle(), "bg-transparent text-white hover:bg-white/10")}>
                        {item.name}
                      </Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
                
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/about" className={cn(navigationMenuTriggerStyle(), "bg-transparent text-white hover:bg-white/10")}>
                      About
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/contact" className={cn(navigationMenuTriggerStyle(), "bg-transparent text-white hover:bg-white/10")}>
                      Contact
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
              <ShoppingBag className="h-5 w-5" />
            </Button>
            
            {/* Profile Dropdown */}
            <div className="relative hidden md:block">
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-white hover:bg-white/10"
                onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
              >
                <User className="h-5 w-5" />
              </Button>
              
              {isProfileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 z-50">
                  <Link href="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    <User className="w-4 h-4 inline mr-2" />
                    Profile
                  </Link>
                  <Link href="/orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    <Package className="w-4 h-4 inline mr-2" />
                    My Orders
                  </Link>
                  <Link href="/addresses" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    <MapPin className="w-4 h-4 inline mr-2" />
                    Addresses
                  </Link>
                  <Link href="/settings" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    <Settings className="w-4 h-4 inline mr-2" />
                    Settings
                  </Link>
                  <hr className="my-2" />
                  <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    <LogOut className="w-4 h-4 inline mr-2" />
                    Logout
                  </button>
                </div>
              )}
            </div>
            
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden text-white hover:bg-white/10"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-black/30 backdrop-blur-lg">
            <div className="px-4 pt-4 pb-6 space-y-2">
              {/* Navigation Links */}
              <div className="space-y-1">
                {navItems.map((item) => (
                  <Link
                    key={item.link}
                    href={item.link}
                    className="text-white hover:text-gray-200 hover:bg-white/10 block px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 border border-transparent hover:border-white/20"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                <Link
                  href="/about"
                  className="text-white hover:text-gray-200 hover:bg-white/10 block px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 border border-transparent hover:border-white/20"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  About
                </Link>
                <Link
                  href="/contact"
                  className="text-white hover:text-gray-200 hover:bg-white/10 block px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 border border-transparent hover:border-white/20"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Contact
                </Link>
              </div>
              
              {/* Mobile Profile Section */}
              <div className="border-t border-white/20 pt-4 mt-6">
                <h3 className="text-xs font-semibold text-white/70 uppercase tracking-wide px-4 mb-3">Account</h3>
                <div className="space-y-1">
                  <Link
                    href="/profile"
                    className="text-white hover:text-gray-200 hover:bg-white/10 flex items-center px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 border border-transparent hover:border-white/20"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <User className="w-5 h-5 mr-3 text-white/80" />
                    Profile
                  </Link>
                  <Link
                    href="/orders"
                    className="text-white hover:text-gray-200 hover:bg-white/10 flex items-center px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 border border-transparent hover:border-white/20"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Package className="w-5 h-5 mr-3 text-white/80" />
                    My Orders
                  </Link>
                  <Link
                    href="/addresses"
                    className="text-white hover:text-gray-200 hover:bg-white/10 flex items-center px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 border border-transparent hover:border-white/20"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <MapPin className="w-5 h-5 mr-3 text-white/80" />
                    Addresses
                  </Link>
                  <Link
                    href="/settings"
                    className="text-white hover:text-gray-200 hover:bg-white/10 flex items-center px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 border border-transparent hover:border-white/20"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Settings className="w-5 h-5 mr-3 text-white/80" />
                    Settings
                  </Link>
                  <button className="text-red-300 hover:text-red-200 hover:bg-red-500/20 flex items-center w-full px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 border border-transparent hover:border-red-300/30">
                    <LogOut className="w-5 h-5 mr-3" />
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
 
export default Navbar;