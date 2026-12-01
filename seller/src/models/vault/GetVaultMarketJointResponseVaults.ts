import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketJointResponseVaults {
  id: string;
  name: string;
  status: string;
  rights: string;
  members: number;
  units: number;
  termsCurrent: boolean;
  href: string;
}

export function GetVaultMarketJointResponseVaultsFromJSON(json: any): GetVaultMarketJointResponseVaults {
  return GetVaultMarketJointResponseVaultsFromJSONTyped(json, false);
}

export function GetVaultMarketJointResponseVaultsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketJointResponseVaults {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'status': json['status'],
    'rights': json['rights'],
    'members': json['members'],
    'units': json['units'],
    'termsCurrent': json['termsCurrent'],
    'href': json['href'],
  };
}

export function GetVaultMarketJointResponseVaultsToJSON(value?: GetVaultMarketJointResponseVaults | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'status': value.status,
    'rights': value.rights,
    'members': value.members,
    'units': value.units,
    'termsCurrent': value.termsCurrent,
    'href': value.href,
  };
}

