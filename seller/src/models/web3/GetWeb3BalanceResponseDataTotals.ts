import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3BalanceResponseDataTotals {
  /**
   * EARNED + GRANTED: CBX Crossly holds for you.
   */
  creditBaseUnits: string;
  /**
   * Sum of every linked wallet's own on-chain CBX that could be read.
   */
  walletsBaseUnits: string;
  /**
   * Credit + wallets: every CBX that is yours or yours to spend. CONNECTED headroom is never added (it is permission over wallet tokens already counted).
   */
  allBaseUnits: string;
  /**
   * What a Crossly checkout could draw, in planSpend order: granted, then earned (unstaked), then connected headroom.
   */
  spendableBaseUnits: string;
  /**
   * Wallets whose CBX could not be read, so the wallet total is a floor.
   */
  unreadWallets: number;
}

export function GetWeb3BalanceResponseDataTotalsFromJSON(json: any): GetWeb3BalanceResponseDataTotals {
  return GetWeb3BalanceResponseDataTotalsFromJSONTyped(json, false);
}

export function GetWeb3BalanceResponseDataTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3BalanceResponseDataTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'creditBaseUnits': json['creditBaseUnits'],
    'walletsBaseUnits': json['walletsBaseUnits'],
    'allBaseUnits': json['allBaseUnits'],
    'spendableBaseUnits': json['spendableBaseUnits'],
    'unreadWallets': json['unreadWallets'],
  };
}

export function GetWeb3BalanceResponseDataTotalsToJSON(value?: GetWeb3BalanceResponseDataTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'creditBaseUnits': value.creditBaseUnits,
    'walletsBaseUnits': value.walletsBaseUnits,
    'allBaseUnits': value.allBaseUnits,
    'spendableBaseUnits': value.spendableBaseUnits,
    'unreadWallets': value.unreadWallets,
  };
}

