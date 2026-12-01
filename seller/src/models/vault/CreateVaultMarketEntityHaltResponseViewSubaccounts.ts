import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketEntityHaltResponseViewSubaccounts {
  id: string;
  accountId: string;
  name: string;
  strategyTag?: string | null;
  status: string;
  atCustodian: boolean;
  limits?: { [key: string]: any; } | null;
  effectiveLimits: { [key: string]: any; };
  halted: boolean;
  createdAt: string;
}

export function CreateVaultMarketEntityHaltResponseViewSubaccountsFromJSON(json: any): CreateVaultMarketEntityHaltResponseViewSubaccounts {
  return CreateVaultMarketEntityHaltResponseViewSubaccountsFromJSONTyped(json, false);
}

export function CreateVaultMarketEntityHaltResponseViewSubaccountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketEntityHaltResponseViewSubaccounts {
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
    'effectiveLimits': json['effectiveLimits'],
    'halted': json['halted'],
    'createdAt': json['createdAt'],
  };
}

export function CreateVaultMarketEntityHaltResponseViewSubaccountsToJSON(value?: CreateVaultMarketEntityHaltResponseViewSubaccounts | null): any {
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
    'effectiveLimits': value.effectiveLimits,
    'halted': value.halted,
    'createdAt': value.createdAt,
  };
}

