import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketStatementByMonthResponseOneOf1Holdings {
  vaultItemId: string;
  receiptNo?: string | null;
  bookKey: string;
  title: string;
  markCents?: number | null;
  markQuality: GetVaultMarketStatementByMonthResponseOneOf1HoldingsMarkQualityEnum;
  markDay?: string | null;
  pledged: boolean;
  insuredValueCents?: number | null;
  storageAccruedCents: number;
}

export enum GetVaultMarketStatementByMonthResponseOneOf1HoldingsMarkQualityEnum {
  None = 'none',
  C = 'C',
  A = 'A',
  B = 'B'
}

export function GetVaultMarketStatementByMonthResponseOneOf1HoldingsFromJSON(json: any): GetVaultMarketStatementByMonthResponseOneOf1Holdings {
  return GetVaultMarketStatementByMonthResponseOneOf1HoldingsFromJSONTyped(json, false);
}

export function GetVaultMarketStatementByMonthResponseOneOf1HoldingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketStatementByMonthResponseOneOf1Holdings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vaultItemId': json['vaultItemId'],
    'receiptNo': !exists(json, 'receiptNo') ? undefined : json['receiptNo'],
    'bookKey': json['bookKey'],
    'title': json['title'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'markQuality': json['markQuality'],
    'markDay': !exists(json, 'markDay') ? undefined : json['markDay'],
    'pledged': json['pledged'],
    'insuredValueCents': !exists(json, 'insuredValueCents') ? undefined : json['insuredValueCents'],
    'storageAccruedCents': json['storageAccruedCents'],
  };
}

export function GetVaultMarketStatementByMonthResponseOneOf1HoldingsToJSON(value?: GetVaultMarketStatementByMonthResponseOneOf1Holdings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vaultItemId': value.vaultItemId,
    'receiptNo': value.receiptNo,
    'bookKey': value.bookKey,
    'title': value.title,
    'markCents': value.markCents,
    'markQuality': value.markQuality,
    'markDay': value.markDay,
    'pledged': value.pledged,
    'insuredValueCents': value.insuredValueCents,
    'storageAccruedCents': value.storageAccruedCents,
  };
}

