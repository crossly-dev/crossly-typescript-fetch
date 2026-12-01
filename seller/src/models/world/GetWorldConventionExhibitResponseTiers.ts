import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldConventionExhibitResponseTiers {
  id: string;
  name: string;
  size: GetWorldConventionExhibitResponseTiersSizeEnum;
  priceCents: number;
  count: number;
  left: number;
  capacity: number;
  perks: Array<string>;
}

export enum GetWorldConventionExhibitResponseTiersSizeEnum {
  Small = 'small',
  Large = 'large',
  Medium = 'medium'
}

export function GetWorldConventionExhibitResponseTiersFromJSON(json: any): GetWorldConventionExhibitResponseTiers {
  return GetWorldConventionExhibitResponseTiersFromJSONTyped(json, false);
}

export function GetWorldConventionExhibitResponseTiersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionExhibitResponseTiers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'size': json['size'],
    'priceCents': json['priceCents'],
    'count': json['count'],
    'left': json['left'],
    'capacity': json['capacity'],
    'perks': json['perks'],
  };
}

export function GetWorldConventionExhibitResponseTiersToJSON(value?: GetWorldConventionExhibitResponseTiers | null): any {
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
    'left': value.left,
    'capacity': value.capacity,
    'perks': value.perks,
  };
}

