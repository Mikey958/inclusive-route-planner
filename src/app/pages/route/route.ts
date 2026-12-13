import { DOCUMENT } from '@angular/common';
import { Component, Renderer2, inject, viewChild } from '@angular/core';
import type { AfterViewInit, ElementRef } from '@angular/core';
import { routeDetail } from '../../data/route-detail';
import { Breadcrumbs, type BreadcrumbItem } from '../../shared/ui/breadcrumbs/breadcrumbs';

@Component({
  selector: 'app-route-page',
  host: { class: 'route-page' },
  imports: [Breadcrumbs],
  templateUrl: './route.html',
  styleUrl: './route.scss',
})
export class RoutePage implements AfterViewInit {
  public readonly route = routeDetail;
  private readonly mapContainer = viewChild.required<ElementRef<HTMLDivElement>>('mapContainer');

  private readonly document = inject(DOCUMENT);
  private readonly renderer = inject(Renderer2);

  public readonly breadcrumbItems: readonly BreadcrumbItem[] = [
    { label: 'Маршруты', path: '/routes' },
    { label: routeDetail.title },
  ];

  public ngAfterViewInit(): void {
    const script = this.document.createElement('script');
    script.type = 'text/javascript';
    script.charset = 'utf-8';
    script.async = true;
    script.src = this.route.mapScriptUrl;

    this.renderer.appendChild(this.mapContainer().nativeElement, script);
  }
}
