import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketEntityByIdResponseEntityCaps,
  GetVaultMarketEntityByIdResponseEntityCapsFromJSON,
  GetVaultMarketEntityByIdResponseEntityCapsFromJSONTyped,
  GetVaultMarketEntityByIdResponseEntityCapsToJSON,
} from './GetVaultMarketEntityByIdResponseEntityCaps.ts';

export interface GetVaultMarketEntityByIdResponseEntity {
  caps: GetVaultMarketEntityByIdResponseEntityCaps;
  capsRaised: boolean;
  usdOnly: boolean;
  usdElectedAt?: { [key: string]: any; } | null;
}

export function GetVaultMarketEntityByIdResponseEntityFromJSON(json: any): GetVaultMarketEntityByIdResponseEntity {
  return GetVaultMarketEntityByIdResponseEntityFromJSONTyped(json, false);
}

export function GetVaultMarketEntityByIdResponseEntityFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketEntityByIdResponseEntity {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'caps': GetVaultMarketEntityByIdResponseEntityCapsFromJSON(json['caps']),
    'capsRaised': json['capsRaised'],
    'usdOnly': json['usdOnly'],
    'usdElectedAt': !exists(json, 'usdElectedAt') ? undefined : json['usdElectedAt'],
  };
}

export function GetVaultMarketEntityByIdResponseEntityToJSON(value?: GetVaultMarketEntityByIdResponseEntity | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'caps': GetVaultMarketEntityByIdResponseEntityCapsToJSON(value.caps),
    'capsRaised': value.capsRaised,
    'usdOnly': value.usdOnly,
    'usdElectedAt': value.usdElectedAt,
  };
}

