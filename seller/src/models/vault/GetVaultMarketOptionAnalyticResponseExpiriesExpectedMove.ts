import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionAnalyticResponseExpiriesExpectedMove {
  oneSigmaCents?: number | null;
  straddleCents?: number | null;
  lowCents?: number | null;
  highCents?: number | null;
  pct?: number | null;
}

export function GetVaultMarketOptionAnalyticResponseExpiriesExpectedMoveFromJSON(json: any): GetVaultMarketOptionAnalyticResponseExpiriesExpectedMove {
  return GetVaultMarketOptionAnalyticResponseExpiriesExpectedMoveFromJSONTyped(json, false);
}

export function GetVaultMarketOptionAnalyticResponseExpiriesExpectedMoveFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionAnalyticResponseExpiriesExpectedMove {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'oneSigmaCents': !exists(json, 'oneSigmaCents') ? undefined : json['oneSigmaCents'],
    'straddleCents': !exists(json, 'straddleCents') ? undefined : json['straddleCents'],
    'lowCents': !exists(json, 'lowCents') ? undefined : json['lowCents'],
    'highCents': !exists(json, 'highCents') ? undefined : json['highCents'],
    'pct': !exists(json, 'pct') ? undefined : json['pct'],
  };
}

export function GetVaultMarketOptionAnalyticResponseExpiriesExpectedMoveToJSON(value?: GetVaultMarketOptionAnalyticResponseExpiriesExpectedMove | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'oneSigmaCents': value.oneSigmaCents,
    'straddleCents': value.straddleCents,
    'lowCents': value.lowCents,
    'highCents': value.highCents,
    'pct': value.pct,
  };
}

