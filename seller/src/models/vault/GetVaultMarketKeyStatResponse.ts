import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketKeyStatResponseGemRate,
  GetVaultMarketKeyStatResponseGemRateFromJSON,
  GetVaultMarketKeyStatResponseGemRateFromJSONTyped,
  GetVaultMarketKeyStatResponseGemRateToJSON,
} from './GetVaultMarketKeyStatResponseGemRate.ts';

export interface GetVaultMarketKeyStatResponse {
  bookKey: string;
  gemRate: GetVaultMarketKeyStatResponseGemRate;
}

export function GetVaultMarketKeyStatResponseFromJSON(json: any): GetVaultMarketKeyStatResponse {
  return GetVaultMarketKeyStatResponseFromJSONTyped(json, false);
}

export function GetVaultMarketKeyStatResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketKeyStatResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'gemRate': GetVaultMarketKeyStatResponseGemRateFromJSON(json['gemRate']),
  };
}

export function GetVaultMarketKeyStatResponseToJSON(value?: GetVaultMarketKeyStatResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'gemRate': GetVaultMarketKeyStatResponseGemRateToJSON(value.gemRate),
  };
}

