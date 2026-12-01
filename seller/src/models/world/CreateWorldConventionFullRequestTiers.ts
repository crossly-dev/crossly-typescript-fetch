import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldConventionFullRequestTiers {
  name: string;
  size: CreateWorldConventionFullRequestTiersSizeEnum;
  priceCents: number;
  count: number;
  id?: string;
  perks?: Array<string>;
}

export enum CreateWorldConventionFullRequestTiersSizeEnum {
  Small = 'small',
  Large = 'large',
  Medium = 'medium'
}

export function CreateWorldConventionFullRequestTiersFromJSON(json: any): CreateWorldConventionFullRequestTiers {
  return CreateWorldConventionFullRequestTiersFromJSONTyped(json, false);
}

export function CreateWorldConventionFullRequestTiersFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionFullRequestTiers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'size': json['size'],
    'priceCents': json['priceCents'],
    'count': json['count'],
    'id': !exists(json, 'id') ? undefined : json['id'],
    'perks': !exists(json, 'perks') ? undefined : json['perks'],
  };
}

export function CreateWorldConventionFullRequestTiersToJSON(value?: CreateWorldConventionFullRequestTiers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'size': value.size,
    'priceCents': value.priceCents,
    'count': value.count,
    'id': value.id,
    'perks': value.perks,
  };
}

