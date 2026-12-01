import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldEarningResponseDataBalances {
  /**
   * Not yet matured (inside the chargeback window).
   */
  pendingCents: number;
  /**
   * Matured and unpaid: what the next payout would send (if ≥ the minimum).
   */
  availableCents: number;
  /**
   * Matured but held (fraud review / policy hold).
   */
  heldCents: number;
  paidCents: number;
  /**
   * Everything ever credited net of reversals.
   */
  lifetimeCents: number;
}

export function GetWorldEarningResponseDataBalancesFromJSON(json: any): GetWorldEarningResponseDataBalances {
  return GetWorldEarningResponseDataBalancesFromJSONTyped(json, false);
}

export function GetWorldEarningResponseDataBalancesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldEarningResponseDataBalances {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pendingCents': json['pendingCents'],
    'availableCents': json['availableCents'],
    'heldCents': json['heldCents'],
    'paidCents': json['paidCents'],
    'lifetimeCents': json['lifetimeCents'],
  };
}

export function GetWorldEarningResponseDataBalancesToJSON(value?: GetWorldEarningResponseDataBalances | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pendingCents': value.pendingCents,
    'availableCents': value.availableCents,
    'heldCents': value.heldCents,
    'paidCents': value.paidCents,
    'lifetimeCents': value.lifetimeCents,
  };
}

