import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerGroupBuyShareLinkResponseDataNext {
  qtyNeeded: number;
  priceCents: number;
}

export function GetBuyerGroupBuyShareLinkResponseDataNextFromJSON(json: any): GetBuyerGroupBuyShareLinkResponseDataNext {
  return GetBuyerGroupBuyShareLinkResponseDataNextFromJSONTyped(json, false);
}

export function GetBuyerGroupBuyShareLinkResponseDataNextFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerGroupBuyShareLinkResponseDataNext {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'qtyNeeded': json['qtyNeeded'],
    'priceCents': json['priceCents'],
  };
}

export function GetBuyerGroupBuyShareLinkResponseDataNextToJSON(value?: GetBuyerGroupBuyShareLinkResponseDataNext | null): any {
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

