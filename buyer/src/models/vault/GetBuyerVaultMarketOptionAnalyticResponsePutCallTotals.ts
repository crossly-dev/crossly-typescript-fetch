import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketOptionAnalyticResponsePutCallTotals {
  callOi: number;
  putOi: number;
  callVol: number;
  putVol: number;
}

export function GetBuyerVaultMarketOptionAnalyticResponsePutCallTotalsFromJSON(json: any): GetBuyerVaultMarketOptionAnalyticResponsePutCallTotals {
  return GetBuyerVaultMarketOptionAnalyticResponsePutCallTotalsFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketOptionAnalyticResponsePutCallTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionAnalyticResponsePutCallTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'callOi': json['callOi'],
    'putOi': json['putOi'],
    'callVol': json['callVol'],
    'putVol': json['putVol'],
  };
}

export function GetBuyerVaultMarketOptionAnalyticResponsePutCallTotalsToJSON(value?: GetBuyerVaultMarketOptionAnalyticResponsePutCallTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'callOi': value.callOi,
    'putOi': value.putOi,
    'callVol': value.callVol,
    'putVol': value.putVol,
  };
}

