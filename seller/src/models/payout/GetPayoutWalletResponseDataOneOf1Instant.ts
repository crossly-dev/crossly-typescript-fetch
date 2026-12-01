import { exists, mapValues } from '../../runtime.ts';
export interface GetPayoutWalletResponseDataOneOf1Instant {
  /**
   * Instant payouts possible right now: account active, USD, an eligible destination, money to move.
   */
  available: boolean;
  /**
   * Why not, in words; null when available.
   */
  reason?: string | null;
  maxCents: number;
  feeCents: number;
  /**
   * The rate in words, e.g. "1.5% (min $0.50)".
   */
  feeLabel: string;
  netCents: number;
}

export function GetPayoutWalletResponseDataOneOf1InstantFromJSON(json: any): GetPayoutWalletResponseDataOneOf1Instant {
  return GetPayoutWalletResponseDataOneOf1InstantFromJSONTyped(json, false);
}

export function GetPayoutWalletResponseDataOneOf1InstantFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPayoutWalletResponseDataOneOf1Instant {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'available': json['available'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'maxCents': json['maxCents'],
    'feeCents': json['feeCents'],
    'feeLabel': json['feeLabel'],
    'netCents': json['netCents'],
  };
}

export function GetPayoutWalletResponseDataOneOf1InstantToJSON(value?: GetPayoutWalletResponseDataOneOf1Instant | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'available': value.available,
    'reason': value.reason,
    'maxCents': value.maxCents,
    'feeCents': value.feeCents,
    'feeLabel': value.feeLabel,
    'netCents': value.netCents,
  };
}

