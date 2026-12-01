import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketOptionHedgeResponseCoveredCalls,
  GetVaultMarketOptionHedgeResponseCoveredCallsFromJSON,
  GetVaultMarketOptionHedgeResponseCoveredCallsFromJSONTyped,
  GetVaultMarketOptionHedgeResponseCoveredCallsToJSON,
} from './GetVaultMarketOptionHedgeResponseCoveredCalls.ts';
import {
  GetVaultMarketOptionHedgeResponseProtectivePuts,
  GetVaultMarketOptionHedgeResponseProtectivePutsFromJSON,
  GetVaultMarketOptionHedgeResponseProtectivePutsFromJSONTyped,
  GetVaultMarketOptionHedgeResponseProtectivePutsToJSON,
} from './GetVaultMarketOptionHedgeResponseProtectivePuts.ts';

export interface GetVaultMarketOptionHedgeResponse {
  protectivePuts: Array<GetVaultMarketOptionHedgeResponseProtectivePuts>;
  coveredCalls: Array<GetVaultMarketOptionHedgeResponseCoveredCalls>;
}

export function GetVaultMarketOptionHedgeResponseFromJSON(json: any): GetVaultMarketOptionHedgeResponse {
  return GetVaultMarketOptionHedgeResponseFromJSONTyped(json, false);
}

export function GetVaultMarketOptionHedgeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionHedgeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'protectivePuts': ((json['protectivePuts'] as Array<any>).map(GetVaultMarketOptionHedgeResponseProtectivePutsFromJSON)),
    'coveredCalls': ((json['coveredCalls'] as Array<any>).map(GetVaultMarketOptionHedgeResponseCoveredCallsFromJSON)),
  };
}

export function GetVaultMarketOptionHedgeResponseToJSON(value?: GetVaultMarketOptionHedgeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'protectivePuts': ((value.protectivePuts as Array<any>).map(GetVaultMarketOptionHedgeResponseProtectivePutsToJSON)),
    'coveredCalls': ((value.coveredCalls as Array<any>).map(GetVaultMarketOptionHedgeResponseCoveredCallsToJSON)),
  };
}

