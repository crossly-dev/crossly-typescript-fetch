import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerMarketPurchaseOptionResponseDataGradingRuns {
  id: string;
  graderName: string;
  tierName: string;
  priceCents: number;
  cutoffAt: string;
}

export function GetBuyerMarketPurchaseOptionResponseDataGradingRunsFromJSON(json: any): GetBuyerMarketPurchaseOptionResponseDataGradingRuns {
  return GetBuyerMarketPurchaseOptionResponseDataGradingRunsFromJSONTyped(json, false);
}

export function GetBuyerMarketPurchaseOptionResponseDataGradingRunsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerMarketPurchaseOptionResponseDataGradingRuns {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'graderName': json['graderName'],
    'tierName': json['tierName'],
    'priceCents': json['priceCents'],
    'cutoffAt': json['cutoffAt'],
  };
}

export function GetBuyerMarketPurchaseOptionResponseDataGradingRunsToJSON(value?: GetBuyerMarketPurchaseOptionResponseDataGradingRuns | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'graderName': value.graderName,
    'tierName': value.tierName,
    'priceCents': value.priceCents,
    'cutoffAt': value.cutoffAt,
  };
}

