import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketTodResponseUnits {
  designatedTo?: string | null;
  plannedFor?: string | null;
  vaultItemId: string;
  name: string;
  imageUrl?: string | null;
  grade?: string | null;
  status: string;
  markCents?: number | null;
  valueCents: number;
}

export function GetVaultMarketTodResponseUnitsFromJSON(json: any): GetVaultMarketTodResponseUnits {
  return GetVaultMarketTodResponseUnitsFromJSONTyped(json, false);
}

export function GetVaultMarketTodResponseUnitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTodResponseUnits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'designatedTo': !exists(json, 'designatedTo') ? undefined : json['designatedTo'],
    'plannedFor': !exists(json, 'plannedFor') ? undefined : json['plannedFor'],
    'vaultItemId': json['vaultItemId'],
    'name': json['name'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'grade': !exists(json, 'grade') ? undefined : json['grade'],
    'status': json['status'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'valueCents': json['valueCents'],
  };
}

export function GetVaultMarketTodResponseUnitsToJSON(value?: GetVaultMarketTodResponseUnits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'designatedTo': value.designatedTo,
    'plannedFor': value.plannedFor,
    'vaultItemId': value.vaultItemId,
    'name': value.name,
    'imageUrl': value.imageUrl,
    'grade': value.grade,
    'status': value.status,
    'markCents': value.markCents,
    'valueCents': value.valueCents,
  };
}

