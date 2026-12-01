import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldConventionManageResponseTiers {
  id: string;
  name: string;
  size: string;
  priceCents: number;
  count: number;
  perks: Array<string>;
}

export function GetWorldConventionManageResponseTiersFromJSON(json: any): GetWorldConventionManageResponseTiers {
  return GetWorldConventionManageResponseTiersFromJSONTyped(json, false);
}

export function GetWorldConventionManageResponseTiersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionManageResponseTiers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'size': json['size'],
    'priceCents': json['priceCents'],
    'count': json['count'],
    'perks': json['perks'],
  };
}

export function GetWorldConventionManageResponseTiersToJSON(value?: GetWorldConventionManageResponseTiers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'size': value.size,
    'priceCents': value.priceCents,
    'count': value.count,
    'perks': value.perks,
  };
}

