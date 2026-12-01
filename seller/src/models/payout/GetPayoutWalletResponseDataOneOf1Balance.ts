import { exists, mapValues } from '../../runtime.ts';
export interface GetPayoutWalletResponseDataOneOf1Balance {
  availableCents: number;
  pendingCents: number;
  instantAvailableCents: number;
  currency: string;
}

export function GetPayoutWalletResponseDataOneOf1BalanceFromJSON(json: any): GetPayoutWalletResponseDataOneOf1Balance {
  return GetPayoutWalletResponseDataOneOf1BalanceFromJSONTyped(json, false);
}

export function GetPayoutWalletResponseDataOneOf1BalanceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPayoutWalletResponseDataOneOf1Balance {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'availableCents': json['availableCents'],
    'pendingCents': json['pendingCents'],
    'instantAvailableCents': json['instantAvailableCents'],
    'currency': json['currency'],
  };
}

export function GetPayoutWalletResponseDataOneOf1BalanceToJSON(value?: GetPayoutWalletResponseDataOneOf1Balance | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'availableCents': value.availableCents,
    'pendingCents': value.pendingCents,
    'instantAvailableCents': value.instantAvailableCents,
    'currency': value.currency,
  };
}

