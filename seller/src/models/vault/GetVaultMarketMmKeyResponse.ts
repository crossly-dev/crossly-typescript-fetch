import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketMmKeyResponseDmm,
  GetVaultMarketMmKeyResponseDmmFromJSON,
  GetVaultMarketMmKeyResponseDmmFromJSONTyped,
  GetVaultMarketMmKeyResponseDmmToJSON,
} from './GetVaultMarketMmKeyResponseDmm.ts';

export interface GetVaultMarketMmKeyResponse {
  bookKey: string;
  dmm?: GetVaultMarketMmKeyResponseDmm | null;
  lpCount: number;
}

export function GetVaultMarketMmKeyResponseFromJSON(json: any): GetVaultMarketMmKeyResponse {
  return GetVaultMarketMmKeyResponseFromJSONTyped(json, false);
}

export function GetVaultMarketMmKeyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMmKeyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'dmm': !exists(json, 'dmm') ? undefined : GetVaultMarketMmKeyResponseDmmFromJSON(json['dmm']),
    'lpCount': json['lpCount'],
  };
}

export function GetVaultMarketMmKeyResponseToJSON(value?: GetVaultMarketMmKeyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'dmm': GetVaultMarketMmKeyResponseDmmToJSON(value.dmm),
    'lpCount': value.lpCount,
  };
}

