import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

/**
 * (TP1 exo 2, corrigé) Calculateur TTC.
 * Les 3 saisies sont des signaux ; tous les résultats sont des computed()
 * (remplacent les getters : recalculés uniquement quand une saisie change).
 * Remise : quantité > 10 => 20 %, quantité > 15 => 30 %.
 */
@Component({
  selector: 'app-ttc',
  imports: [FormsModule, CurrencyPipe],
  templateUrl: './ttc.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TtcComponent {
  protected readonly prixHT = signal(0);
  protected readonly quantite = signal(1);
  protected readonly tva = signal(18);

  protected readonly prixUnitaireTTC = computed(() => this.prixHT() * (1 + this.tva() / 100));

  protected readonly tauxRemise = computed(() => {
    const q = this.quantite();
    if (q > 15) return 0.3;
    if (q > 10) return 0.2;
    return 0;
  });

  protected readonly montantRemise = computed(() => this.prixUnitaireTTC() * this.quantite() * this.tauxRemise());
  protected readonly prixTotalTTC = computed(() => this.prixUnitaireTTC() * this.quantite() - this.montantRemise());
}
