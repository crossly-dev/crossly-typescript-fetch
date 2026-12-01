import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketShareBasketBuyResponse {
  basketId: string;
  practice: boolean;
  amountCents: number;
  spentCents: number;
  leftCents: number;
  lines: Array<{ [key: string]: any; }>;
  note: string;
}

export function CreateVaultMarketShareBasketBuyResponseFromJSON(json: any): CreateVaultMarketShareBasketBuyResponse {
  return CreateVaultMarketShareBasketBuyResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketShareBasketBuyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareBasketBuyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'basketId': json['basketId'],
    'practice': json['practice'],
    'amountCents': json['amountCents'],
    'spentCents': json['spentCents'],
    'leftCents': json['leftCents'],
    'lines': json['lines'],
    'note': json['note'],
  };
}

export function CreateVaultMarketShareBasketBuyResponseToJSON(value?: CreateVaultMarketShareBasketBuyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'basketId': value.basketId,
    'practice': value.practice,
    'amountCents': value.amountCents,
    'spentCents': value.spentCents,
    'leftCents': value.leftCents,
    'lines': value.lines,
    'note': value.note,
  };
}

