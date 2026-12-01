import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketOptionPositionResponseAccount,
  GetBuyerVaultMarketOptionPositionResponseAccountFromJSON,
  GetBuyerVaultMarketOptionPositionResponseAccountFromJSONTyped,
  GetBuyerVaultMarketOptionPositionResponseAccountToJSON,
} from './GetBuyerVaultMarketOptionPositionResponseAccount.ts';
import {
  GetBuyerVaultMarketOptionPositionResponsePositions,
  GetBuyerVaultMarketOptionPositionResponsePositionsFromJSON,
  GetBuyerVaultMarketOptionPositionResponsePositionsFromJSONTyped,
  GetBuyerVaultMarketOptionPositionResponsePositionsToJSON,
} from './GetBuyerVaultMarketOptionPositionResponsePositions.ts';

export interface GetBuyerVaultMarketOptionPositionResponse {
  account: GetBuyerVaultMarketOptionPositionResponseAccount;
  positions: Array<GetBuyerVaultMarketOptionPositionResponsePositions>;
}

export function GetBuyerVaultMarketOptionPositionResponseFromJSON(json: any): GetBuyerVaultMarketOptionPositionResponse {
  return GetBuyerVaultMarketOptionPositionResponseFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketOptionPositionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionPositionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'account': GetBuyerVaultMarketOptionPositionResponseAccountFromJSON(json['account']),
    'positions': ((json['positions'] as Array<any>).map(GetBuyerVaultMarketOptionPositionResponsePositionsFromJSON)),
  };
}

export function GetBuyerVaultMarketOptionPositionResponseToJSON(value?: GetBuyerVaultMarketOptionPositionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'account': GetBuyerVaultMarketOptionPositionResponseAccountToJSON(value.account),
    'positions': ((value.positions as Array<any>).map(GetBuyerVaultMarketOptionPositionResponsePositionsToJSON)),
  };
}

