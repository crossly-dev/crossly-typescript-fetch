import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketSupplyRoundUpResponseRoundUp,
  GetVaultMarketSupplyRoundUpResponseRoundUpFromJSON,
  GetVaultMarketSupplyRoundUpResponseRoundUpFromJSONTyped,
  GetVaultMarketSupplyRoundUpResponseRoundUpToJSON,
} from './GetVaultMarketSupplyRoundUpResponseRoundUp.ts';

export interface GetVaultMarketSupplyRoundUpResponse {
  roundUp?: GetVaultMarketSupplyRoundUpResponseRoundUp | null;
}

export function GetVaultMarketSupplyRoundUpResponseFromJSON(json: any): GetVaultMarketSupplyRoundUpResponse {
  return GetVaultMarketSupplyRoundUpResponseFromJSONTyped(json, false);
}

export function GetVaultMarketSupplyRoundUpResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSupplyRoundUpResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'roundUp': !exists(json, 'roundUp') ? undefined : GetVaultMarketSupplyRoundUpResponseRoundUpFromJSON(json['roundUp']),
  };
}

export function GetVaultMarketSupplyRoundUpResponseToJSON(value?: GetVaultMarketSupplyRoundUpResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'roundUp': GetVaultMarketSupplyRoundUpResponseRoundUpToJSON(value.roundUp),
  };
}

