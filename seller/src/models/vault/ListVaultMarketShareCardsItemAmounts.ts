import { exists, mapValues } from '../../runtime.ts';
/**
 * Only when the owner turned amounts on.
 */
export interface ListVaultMarketShareCardsItemAmounts {
  fillCents?: number | null;
  exitCents?: number | null;
  valueCents?: number | null;
  pnlCents?: number | null;
}

export function ListVaultMarketShareCardsItemAmountsFromJSON(json: any): ListVaultMarketShareCardsItemAmounts {
  return ListVaultMarketShareCardsItemAmountsFromJSONTyped(json, false);
}

export function ListVaultMarketShareCardsItemAmountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareCardsItemAmounts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'fillCents': !exists(json, 'fillCents') ? undefined : json['fillCents'],
    'exitCents': !exists(json, 'exitCents') ? undefined : json['exitCents'],
    'valueCents': !exists(json, 'valueCents') ? undefined : json['valueCents'],
    'pnlCents': !exists(json, 'pnlCents') ? undefined : json['pnlCents'],
  };
}

export function ListVaultMarketShareCardsItemAmountsToJSON(value?: ListVaultMarketShareCardsItemAmounts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'fillCents': value.fillCents,
    'exitCents': value.exitCents,
    'valueCents': value.valueCents,
    'pnlCents': value.pnlCents,
  };
}

