import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketEntityByIdResponseEntityCaps,
  GetVaultMarketEntityByIdResponseEntityCapsFromJSON,
  GetVaultMarketEntityByIdResponseEntityCapsFromJSONTyped,
  GetVaultMarketEntityByIdResponseEntityCapsToJSON,
} from './GetVaultMarketEntityByIdResponseEntityCaps.ts';

export interface GetVaultMarketEntityByIdResponseSubaccounts {
  id: string;
  accountId: string;
  name: string;
  strategyTag?: string | null;
  status: string;
  atCustodian: boolean;
  limits?: { [key: string]: any; } | null;
  effectiveLimits: GetVaultMarketEntityByIdResponseEntityCaps;
  halted: boolean;
  createdAt: string;
}

export function GetVaultMarketEntityByIdResponseSubaccountsFromJSON(json: any): GetVaultMarketEntityByIdResponseSubaccounts {
  return GetVaultMarketEntityByIdResponseSubaccountsFromJSONTyped(json, false);
}

export function GetVaultMarketEntityByIdResponseSubaccountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketEntityByIdResponseSubaccounts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'accountId': json['accountId'],
    'name': json['name'],
    'strategyTag': !exists(json, 'strategyTag') ? undefined : json['strategyTag'],
    'status': json['status'],
    'atCustodian': json['atCustodian'],
    'limits': !exists(json, 'limits') ? undefined : json['limits'],
    'effectiveLimits': GetVaultMarketEntityByIdResponseEntityCapsFromJSON(json['effectiveLimits']),
    'halted': json['halted'],
    'createdAt': json['createdAt'],
  };
}

export function GetVaultMarketEntityByIdResponseSubaccountsToJSON(value?: GetVaultMarketEntityByIdResponseSubaccounts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'accountId': value.accountId,
    'name': value.name,
    'strategyTag': value.strategyTag,
    'status': value.status,
    'atCustodian': value.atCustodian,
    'limits': value.limits,
    'effectiveLimits': GetVaultMarketEntityByIdResponseEntityCapsToJSON(value.effectiveLimits),
    'halted': value.halted,
    'createdAt': value.createdAt,
  };
}

