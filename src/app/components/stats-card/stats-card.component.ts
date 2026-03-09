import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stats-card',
  standalone: true,
  template: `
    <div class="bg-[var(--background)] border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
      <div class="flex items-start justify-between">
        <div class="flex-1">
          <p class="text-sm text-gray-500 mb-1">{{ title }}</p>
          <p class="text-2xl font-bold text-[var(--foreground)]">{{ value }}</p>
          @if (description) {
            <p class="text-sm text-gray-500 mt-1">{{ description }}</p>
          }
          @if (trendValue !== undefined) {
            <div class="flex items-center mt-2">
              <span class="text-sm font-medium" [class.text-green-600]="trendPositive" [class.text-red-600]="!trendPositive">
                {{ trendPositive ? '↑' : '↓' }} {{ trendValue }}%
              </span>
              <span class="text-sm text-gray-500 ml-1">from last month</span>
            </div>
          }
        </div>
        @if (iconPath) {
          <div class="ml-4 p-3 rounded-lg" style="background-color: var(--primary-light)">
            <svg class="w-6 h-6 text-[var(--foreground)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" [attr.d]="iconPath" />
            </svg>
          </div>
        }
      </div>
    </div>
  `,
})
export class StatsCardComponent {
  @Input() title = '';
  @Input() value: string | number = '';
  @Input() description?: string;
  @Input() trendValue?: number;
  @Input() trendPositive = true;
  @Input() iconPath?: string;
}
