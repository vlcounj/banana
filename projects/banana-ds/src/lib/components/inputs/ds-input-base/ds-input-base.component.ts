import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  Signal,
} from '@angular/core';

@Component({
  selector: 'ds-ds-input-base',
  template: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
})
export class DsInputBaseComponent {
  readonly variant = input<'primary' | 'secondary' | 'tertiary'>('primary');
  readonly disabled = input<boolean>(false);
  public readonly matVariant: Signal<'elevated' | 'outlined' | 'filled'> =
    computed(() => {
      switch (this.variant()) {
        case 'secondary':
          return 'outlined';
        case 'tertiary':
          return 'elevated';
        case 'primary':
        default:
          return 'filled';
      }
    });
}
