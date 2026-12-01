import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketOptionAnalyticResponseExpiries,
  GetBuyerVaultMarketOptionAnalyticResponseExpiriesFromJSON,
  GetBuyerVaultMarketOptionAnalyticResponseExpiriesFromJSONTyped,
  GetBuyerVaultMarketOptionAnalyticResponseExpiriesToJSON,
} from './GetBuyerVaultMarketOptionAnalyticResponseExpiries.ts';
import {
  GetBuyerVaultMarketOptionAnalyticResponseHistoricalVol,
  GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolFromJSON,
  GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolFromJSONTyped,
  GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolToJSON,
} from './GetBuyerVaultMarketOptionAnalyticResponseHistoricalVol.ts';
import {
  GetBuyerVaultMarketOptionAnalyticResponseIv,
  GetBuyerVaultMarketOptionAnalyticResponseIvFromJSON,
  GetBuyerVaultMarketOptionAnalyticResponseIvFromJSONTyped,
  GetBuyerVaultMarketOptionAnalyticResponseIvToJSON,
} from './GetBuyerVaultMarketOptionAnalyticResponseIv.ts';
import {
  GetBuyerVaultMarketOptionAnalyticResponsePutCall,
  GetBuyerVaultMarketOptionAnalyticResponsePutCallFromJSON,
  GetBuyerVaultMarketOptionAnalyticResponsePutCallFromJSONTyped,
  GetBuyerVaultMarketOptionAnalyticResponsePutCallToJSON,
} from './GetBuyerVaultMarketOptionAnalyticResponsePutCall.ts';
import {
  GetBuyerVaultMarketOptionAnalyticResponseSmile,
  GetBuyerVaultMarketOptionAnalyticResponseSmileFromJSON,
  GetBuyerVaultMarketOptionAnalyticResponseSmileFromJSONTyped,
  GetBuyerVaultMarketOptionAnalyticResponseSmileToJSON,
} from './GetBuyerVaultMarketOptionAnalyticResponseSmile.ts';
import {
  GetBuyerVaultMarketOptionAnalyticResponseSurface,
  GetBuyerVaultMarketOptionAnalyticResponseSurfaceFromJSON,
  GetBuyerVaultMarketOptionAnalyticResponseSurfaceFromJSONTyped,
  GetBuyerVaultMarketOptionAnalyticResponseSurfaceToJSON,
} from './GetBuyerVaultMarketOptionAnalyticResponseSurface.ts';
import {
  GetBuyerVaultMarketOptionAnalyticResponseUnderlying,
  GetBuyerVaultMarketOptionAnalyticResponseUnderlyingFromJSON,
  GetBuyerVaultMarketOptionAnalyticResponseUnderlyingFromJSONTyped,
  GetBuyerVaultMarketOptionAnalyticResponseUnderlyingToJSON,
} from './GetBuyerVaultMarketOptionAnalyticResponseUnderlying.ts';

export interface GetBuyerVaultMarketOptionAnalyticResponse {
  underlying: GetBuyerVaultMarketOptionAnalyticResponseUnderlying;
  rate: number;
  refVol?: number | null;
  iv: GetBuyerVaultMarketOptionAnalyticResponseIv;
  historicalVol: GetBuyerVaultMarketOptionAnalyticResponseHistoricalVol;
  putCall: GetBuyerVaultMarketOptionAnalyticResponsePutCall;
  expiries: Array<GetBuyerVaultMarketOptionAnalyticResponseExpiries>;
  smile?: GetBuyerVaultMarketOptionAnalyticResponseSmile | null;
  surface?: GetBuyerVaultMarketOptionAnalyticResponseSurface | null;
  label: string;
  quality: string;
  derived: boolean;
}

export function GetBuyerVaultMarketOptionAnalyticResponseFromJSON(json: any): GetBuyerVaultMarketOptionAnalyticResponse {
  return GetBuyerVaultMarketOptionAnalyticResponseFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketOptionAnalyticResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionAnalyticResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'underlying': GetBuyerVaultMarketOptionAnalyticResponseUnderlyingFromJSON(json['underlying']),
    'rate': json['rate'],
    'refVol': !exists(json, 'refVol') ? undefined : json['refVol'],
    'iv': GetBuyerVaultMarketOptionAnalyticResponseIvFromJSON(json['iv']),
    'historicalVol': GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolFromJSON(json['historicalVol']),
    'putCall': GetBuyerVaultMarketOptionAnalyticResponsePutCallFromJSON(json['putCall']),
    'expiries': ((json['expiries'] as Array<any>).map(GetBuyerVaultMarketOptionAnalyticResponseExpiriesFromJSON)),
    'smile': !exists(json, 'smile') ? undefined : GetBuyerVaultMarketOptionAnalyticResponseSmileFromJSON(json['smile']),
    'surface': !exists(json, 'surface') ? undefined : GetBuyerVaultMarketOptionAnalyticResponseSurfaceFromJSON(json['surface']),
    'label': json['label'],
    'quality': json['quality'],
    'derived': json['derived'],
  };
}

export function GetBuyerVaultMarketOptionAnalyticResponseToJSON(value?: GetBuyerVaultMarketOptionAnalyticResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'underlying': GetBuyerVaultMarketOptionAnalyticResponseUnderlyingToJSON(value.underlying),
    'rate': value.rate,
    'refVol': value.refVol,
    'iv': GetBuyerVaultMarketOptionAnalyticResponseIvToJSON(value.iv),
    'historicalVol': GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolToJSON(value.historicalVol),
    'putCall': GetBuyerVaultMarketOptionAnalyticResponsePutCallToJSON(value.putCall),
    'expiries': ((value.expiries as Array<any>).map(GetBuyerVaultMarketOptionAnalyticResponseExpiriesToJSON)),
    'smile': GetBuyerVaultMarketOptionAnalyticResponseSmileToJSON(value.smile),
    'surface': GetBuyerVaultMarketOptionAnalyticResponseSurfaceToJSON(value.surface),
    'label': value.label,
    'quality': value.quality,
    'derived': value.derived,
  };
}

