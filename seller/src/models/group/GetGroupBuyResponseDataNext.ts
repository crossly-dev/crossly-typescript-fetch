import { exists, mapValues } from '../../runtime.ts';
export interface GetGroupBuyResponseDataNext {
  qtyNeeded: number;
  priceCents: number;
}

export function GetGroupBuyResponseDataNextFromJSON(json: any): GetGroupBuyResponseDataNext {
  return GetGroupBuyResponseDataNextFromJSONTyped(json, false);
}

export function GetGroupBuyResponseDataNextFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGroupBuyResponseDataNext {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'qtyNeeded': json['qtyNeeded'],
    'priceCents': json['priceCents'],
  };
}

export function GetGroupBuyResponseDataNextToJSON(value?: GetGroupBuyResponseDataNext | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'qtyNeeded': value.qtyNeeded,
    'priceCents': value.priceCents,
  };
}

