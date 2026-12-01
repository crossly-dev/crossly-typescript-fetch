import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketTaxResponsePurchases {
  vaultItemId: string;
  title?: string | null;
  at: Date;
  how: GetVaultMarketTaxResponsePurchasesHowEnum;
  costCents?: number | null;
}

export enum GetVaultMarketTaxResponsePurchasesHowEnum {
  Buy = 'buy',
  Sell = 'sell',
  Pack = 'pack',
  Donate = 'donate',
  GiftIn = 'gift_in',
  SwapIn = 'swap_in',
  LoanReturn = 'loan_return',
  GradingIn = 'grading_in',
  OtherIn = 'other_in',
  SwapOut = 'swap_out',
  LoanCash = 'loan_cash',
  Buyback = 'buyback',
  GiftOut = 'gift_out',
  LentOut = 'lent_out',
  OtherOut = 'other_out'
}

export function GetVaultMarketTaxResponsePurchasesFromJSON(json: any): GetVaultMarketTaxResponsePurchases {
  return GetVaultMarketTaxResponsePurchasesFromJSONTyped(json, false);
}

export function GetVaultMarketTaxResponsePurchasesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxResponsePurchases {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vaultItemId': json['vaultItemId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'at': (new Date(json['at'])),
    'how': json['how'],
    'costCents': !exists(json, 'costCents') ? undefined : json['costCents'],
  };
}

export function GetVaultMarketTaxResponsePurchasesToJSON(value?: GetVaultMarketTaxResponsePurchases | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vaultItemId': value.vaultItemId,
    'title': value.title,
    'at': (value.at.toISOString()),
    'how': value.how,
    'costCents': value.costCents,
  };
}

