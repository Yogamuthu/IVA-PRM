import { Component, Inject, OnInit, PLATFORM_ID, signal, effect } from '@angular/core';
import { Router } from '@angular/router';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { SidebarModule, NavModule, DropdownModule, CollapseModule } from '@coreui/angular';
import { RouterModule, NavigationEnd } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Output, EventEmitter } from '@angular/core';

interface NavItem {
  name: string;
  url?: string;
  icon: string;
  children?: NavItem[];
  isOpen?: boolean;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    CommonModule,
    SidebarModule,
    NavModule,
    DropdownModule,
    CollapseModule,
    RouterModule,
    MatIconModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.scss']
})
export class Sidebar implements OnInit {
  @Output() onToggle = new EventEmitter<boolean>();
  
  // Signals
  public sidebarUnfolded = false;
  sidebarVisible = signal(true);
  isMobile = signal(false);
  sideNavMode: 'side' | 'over' = 'side';
  hasBackdrop = false;
  breadcrumbParts = signal<string[]>([]);
  
  
  navItems = signal<NavItem[]>([
    { name: 'AssetsTypes', url: '/dashboard', icon: 'dashboard' },
    {
      name: 'Properties',
      icon: 'group',
      isOpen: false,
      children: [
      { name: 'Projects', url: '/management/ProjectView', icon: 'business'},
      { name: 'Assets', url: '/management/AssetsListView', icon: 'inventory' },
      { name: 'Operators', url: '/management/OperatorView', icon: 'person' },
      { name: 'Piles', url: '/management/PileView', icon: 'construction' },
    ]
    },
     {
      name: 'Project Mapping',
      icon: 'group',
      isOpen: false,
      children: [
      { name: 'Map Project', url: '/management/MapProjectView', icon: 'place' },
      { name: 'View Project', url: '/management/MapProjectDetails', icon: 'visibility' },
    ]
    },
    { name: 'Report', url: '/reports', icon: 'bar_chart' }


  ]);

  
  constructor(private router: Router, @Inject(PLATFORM_ID) private platformId: Object) {
    

    // Auto close sidebar on route change (mobile only)
    // this.router.events.subscribe(event => {
    //   if(event instanceof NavigationEnd){
    //     this.updateBreadcrumb();
    //     if (this.isMobile()) 
    //       this.sidebarVisible.set(false);
    //   }
    // });
    
   

    // Optional: auto-effect example
    effect(() => {
      console.log('Sidebar visible:', this.sidebarVisible());
    });
  }
  private resizeTimeout: any;
  private resizeHandler = () => {
  clearTimeout(this.resizeTimeout);
  this.resizeTimeout = setTimeout(() => this.checkScreenSize(), 100);
};

ngOnInit() {
  this.checkScreenSize();

  if (isPlatformBrowser(this.platformId)) {
    //  Use a named handler so we can remove it later
    window.addEventListener('resize', this.resizeHandler);

    // ✅ Reapply visibility after first render to ensure correct state
    setTimeout(() => {
      if (!this.isMobile()) {
        this.sidebarVisible.set(true);
      }
    }, 0);
  }
}

ngOnDestroy() {
  if (isPlatformBrowser(this.platformId)) {
    window.removeEventListener('resize', this.resizeHandler);
    clearTimeout(this.resizeTimeout);
  }
}

    
  checkScreenSize() {
  if (isPlatformBrowser(this.platformId)) {
    const width = window.innerWidth;
    const isMobile = width < 769;           // <769px: Mobile
    const isTabletOrDesktop = width >= 769; // ≥769px: Tablet + Desktop

    this.isMobile.set(isMobile);

    if (isMobile) {
      // --- Mobile behavior ---
      this.sidebarVisible.set(false);
      this.sideNavMode = 'over';   // Overlay mode
      this.hasBackdrop = true;     //  Enable backdrop for mobile
    } else if (isTabletOrDesktop) {
      // --- Tablet + Desktop behavior ---
      this.sidebarVisible.set(true);
      this.sideNavMode = 'side';   // Fixed sidebar
      this.hasBackdrop = false;    //  No backdrop for tablet/desktop
    }
  } else {
    // --- SSR fallback ---
    this.isMobile.set(false);
    this.sidebarVisible.set(true);
    this.sideNavMode = 'side';
    this.hasBackdrop = false;
  }
}


  // Triggered by breadcrumb/menu icon
  toggleSidebar() {
    if (this.isMobile()) { 
    this.sidebarVisible.update(v => !v);
    this.onToggle.emit(this.sidebarVisible());
    }
  }

  closeSidebar() {
  if (this.isMobile()) {
    this.sidebarVisible.set(false);
    this.onToggle.emit(false);
  }
}

   // Expand/Collapse Group Items
toggleCollapse(item: any) {
  item.isOpen = !item.isOpen;
  // Force reactivity for CoreUI collapse
  this.navItems.update(items => [...items]);
}

onItemClick(item: NavItem, event: Event) {
  if (item.children) {
    event.preventDefault();
    event.stopPropagation();
    this.toggleCollapse(item);
  } else {
    this.closeSidebarIfMobile();
  }
}

onTouchItem(item: NavItem, event: TouchEvent) {
  // Prevent duplicate click after touch
  event.preventDefault();
  event.stopPropagation();
  this.toggleCollapse(item);
}

closeSidebarIfMobile() {
  if (this.isMobile()) {
    this.sidebarVisible.set(false);
    this.onToggle.emit(false);
  }
}




closeAllDropdowns() {
  const updatedItems = this.navItems().map(item => ({
    ...item,
    isOpen: false
  }));
  this.navItems.set(updatedItems);
}

  isActive(item: NavItem): boolean {
    const url = this.router.url;
    if (item.url && url.startsWith(item.url)) return true;
    return item.children ? item.children.some(child => url.startsWith(child.url!)) : false;
  }


  updateBreadcrumb() {
    const path = this.router.url.split('/').filter(x => x);
    this.breadcrumbParts.set(path.map(p => p.charAt(0).toUpperCase() + p.slice(1)));
  }

  getLinkFor(part: string) {
    const parts = this.breadcrumbParts();
    const index = parts.indexOf(part) + 1;
    return '/' + parts.slice(0, index).join('/').toLowerCase();
  }

  handleVisibilityChange(visible: boolean) {
  // Only update if the change is different from current state
  if (visible !== this.sidebarVisible()) {
    this.sidebarVisible.set(visible);
  }
}

  shouldBeVisible(): boolean {
    if (isPlatformBrowser(this.platformId)) {
      const width = window.innerWidth;
      return width >= 768; // Visible for tablet (768px+) and desktop
    }
    return true; // Default for server-side
  }


  
 
 

}

