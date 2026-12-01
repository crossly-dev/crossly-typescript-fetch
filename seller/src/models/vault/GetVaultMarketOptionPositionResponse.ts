import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketValuationStatementResponseAccount,
  CreateVaultMarketValuationStatementResponseAccountFromJSON,
  CreateVaultMarketValuationStatementResponseAccountFromJSONTyped,
  CreateVaultMarketValuationStatementResponseAccountToJSON,
} from './CreateVaultMarketValuationStatementResponseAccount.ts';
import {
  GetVaultMarketOptionPositionResponsePositions,
  GetVaultMarketOptionPositionResponsePositionsFromJSON,
  GetVaultMarketOptionPositionResponsePositionsFromJSONTyped,
  GetVaultMarketOptionPositionResponsePositionsToJSON,
} from './GetVaultMarketOptionPositionResponsePositions.ts';

export interface GetVaultMarketOptionPositionResponse {
  account: CreateVaultMarketValuationStatementResponseAccount;
  positions: Array<GetVaultMarketOptionPositionResponsePositions>;
}

export function GetVaultMarketOptionPositionResponseFromJSON(json: any): GetVaultMarketOptionPositionResponse {
  return GetVaultMarketOptionPositionResponseFromJSONTyped(json, false);
}

export function GetVaultMarketOptionPositionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionPositionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'account': CreateVaultMarketValuationStatementResponseAccountFromJSON(json['account']),
    'positions': ((json['positions'] as Array<any>).map(GetVaultMarketOptionPositionResponsePositionsFromJSON)),
  };
}

export function GetVaultMarketOptionPositionResponseToJSON(value?: GetVaultMarketOptionPositionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'account': CreateVaultMarketValuationStatementResponseAccountToJSON(value.account),
    'positions': ((value.positions as Array<any>).map(GetVaultMarketOptionPositionResponsePositionsToJSON)),
  };
}

