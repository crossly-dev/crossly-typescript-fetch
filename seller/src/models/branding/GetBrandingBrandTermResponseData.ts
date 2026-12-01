import { exists, mapValues } from '../../runtime.ts';
import {
  GetBrandingBrandTermResponseDataCurrent,
  GetBrandingBrandTermResponseDataCurrentFromJSON,
  GetBrandingBrandTermResponseDataCurrentFromJSONTyped,
  GetBrandingBrandTermResponseDataCurrentToJSON,
} from './GetBrandingBrandTermResponseDataCurrent.ts';
import {
  GetBrandingBrandTermResponseDataHistory,
  GetBrandingBrandTermResponseDataHistoryFromJSON,
  GetBrandingBrandTermResponseDataHistoryFromJSONTyped,
  GetBrandingBrandTermResponseDataHistoryToJSON,
} from './GetBrandingBrandTermResponseDataHistory.ts';
import {
  GetBrandingBrandTermResponseDataUsage,
  GetBrandingBrandTermResponseDataUsageFromJSON,
  GetBrandingBrandTermResponseDataUsageFromJSONTyped,
  GetBrandingBrandTermResponseDataUsageToJSON,
} from './GetBrandingBrandTermResponseDataUsage.ts';

export interface GetBrandingBrandTermResponseData {
  current: GetBrandingBrandTermResponseDataCurrent;
  usage: GetBrandingBrandTermResponseDataUsage;
  history: Array<GetBrandingBrandTermResponseDataHistory>;
}

export function GetBrandingBrandTermResponseDataFromJSON(json: any): GetBrandingBrandTermResponseData {
  return GetBrandingBrandTermResponseDataFromJSONTyped(json, false);
}

export function GetBrandingBrandTermResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandingBrandTermResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'current': GetBrandingBrandTermResponseDataCurrentFromJSON(json['current']),
    'usage': GetBrandingBrandTermResponseDataUsageFromJSON(json['usage']),
    'history': ((json['history'] as Array<any>).map(GetBrandingBrandTermResponseDataHistoryFromJSON)),
  };
}

export function GetBrandingBrandTermResponseDataToJSON(value?: GetBrandingBrandTermResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'current': GetBrandingBrandTermResponseDataCurrentToJSON(value.current),
    'usage': GetBrandingBrandTermResponseDataUsageToJSON(value.usage),
    'history': ((value.history as Array<any>).map(GetBrandingBrandTermResponseDataHistoryToJSON)),
  };
}

