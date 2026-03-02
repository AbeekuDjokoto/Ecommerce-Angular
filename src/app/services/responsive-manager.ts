import { computed, inject, Injectable, signal } from '@angular/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

/**
 * ResponsiveManager wraps Angular CDK's BreakpointObserver to expose reactive signals
 * for common viewport breakpoints. Use it to adapt layout, show/hide elements, or
 * change behavior based on screen size.
 *
 * - isMobile: matches handset (phones)
 * - isTablet: matches tablet
 * - isDesktop: matches web (desktop)
 * - isSmallScreen: mobile or tablet (not desktop)
 */
@Injectable({
  providedIn: 'root',
})
export class ResponsiveManager {
  private breakpointObserver = inject(BreakpointObserver);

  private handsetMatches = toSignal(
    this.breakpointObserver.observe(Breakpoints.Handset).pipe(map((s) => s.matches)),
    { initialValue: false },
  );

  private tabletMatches = toSignal(
    this.breakpointObserver.observe(Breakpoints.Tablet).pipe(map((s) => s.matches)),
    { initialValue: false },
  );

  private webMatches = toSignal(
    this.breakpointObserver.observe(Breakpoints.Web).pipe(map((s) => s.matches)),
    { initialValue: true },
  );

  /** True when viewport matches handset (phone) breakpoint */
  isMobile = this.handsetMatches;

  /** True when viewport matches tablet breakpoint */
  isTablet = this.tabletMatches;

  /** True when viewport matches web (desktop) breakpoint */
  isDesktop = this.webMatches;

  /** True when viewport is mobile or tablet (not desktop) */
  isSmallScreen = computed(() => this.handsetMatches() || this.tabletMatches());
}
