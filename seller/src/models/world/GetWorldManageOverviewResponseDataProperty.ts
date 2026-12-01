import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldManageOverviewResponseDataProperty {
  enabled: boolean;
  deeds: number;
  needsAttention: number;
  leasedOut: number;
  offeredForLease: number;
  listedForSale: number;
  tenancies: number;
  maintenanceWeeklyCents: number;
  rentInWeeklyCents: number;
  rentOutWeeklyCents: number;
}

export function GetWorldManageOverviewResponseDataPropertyFromJSON(json: any): GetWorldManageOverviewResponseDataProperty {
  return GetWorldManageOverviewResponseDataPropertyFromJSONTyped(json, false);
}

export function GetWorldManageOverviewResponseDataPropertyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageOverviewResponseDataProperty {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'deeds': json['deeds'],
    'needsAttention': json['needsAttention'],
    'leasedOut': json['leasedOut'],
    'offeredForLease': json['offeredForLease'],
    'listedForSale': json['listedForSale'],
    'tenancies': json['tenancies'],
    'maintenanceWeeklyCents': json['maintenanceWeeklyCents'],
    'rentInWeeklyCents': json['rentInWeeklyCents'],
    'rentOutWeeklyCents': json['rentOutWeeklyCents'],
  };
}

export function GetWorldManageOverviewResponseDataPropertyToJSON(value?: GetWorldManageOverviewResponseDataProperty | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
    'deeds': value.deeds,
    'needsAttention': value.needsAttention,
    'leasedOut': value.leasedOut,
    'offeredForLease': value.offeredForLease,
    'listedForSale': value.listedForSale,
    'tenancies': value.tenancies,
    'maintenanceWeeklyCents': value.maintenanceWeeklyCents,
    'rentInWeeklyCents': value.rentInWeeklyCents,
    'rentOutWeeklyCents': value.rentOutWeeklyCents,
  };
}

