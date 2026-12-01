import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldConventionHallResponseContextTiers {
  id: string;
  size: GetWorldConventionHallResponseContextTiersSizeEnum;
  count: number;
  name?: string | null;
}

export enum GetWorldConventionHallResponseContextTiersSizeEnum {
  Small = 'small',
  Large = 'large',
  Medium = 'medium'
}

export function GetWorldConventionHallResponseContextTiersFromJSON(json: any): GetWorldConventionHallResponseContextTiers {
  return GetWorldConventionHallResponseContextTiersFromJSONTyped(json, false);
}

export function GetWorldConventionHallResponseContextTiersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionHallResponseContextTiers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'size': json['size'],
    'count': json['count'],
    'name': !exists(json, 'name') ? undefined : json['name'],
  };
}

export function GetWorldConventionHallResponseContextTiersToJSON(value?: GetWorldConventionHallResponseContextTiers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'size': value.size,
    'count': value.count,
    'name': value.name,
  };
}

