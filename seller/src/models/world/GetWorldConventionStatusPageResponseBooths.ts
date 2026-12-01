import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldConventionStatusPageResponseBooths {
  tierId: string;
  name: string;
  size: GetWorldConventionStatusPageResponseBoothsSizeEnum;
  count: number;
  filled: number;
}

export enum GetWorldConventionStatusPageResponseBoothsSizeEnum {
  Small = 'small',
  Large = 'large',
  Medium = 'medium'
}

export function GetWorldConventionStatusPageResponseBoothsFromJSON(json: any): GetWorldConventionStatusPageResponseBooths {
  return GetWorldConventionStatusPageResponseBoothsFromJSONTyped(json, false);
}

export function GetWorldConventionStatusPageResponseBoothsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionStatusPageResponseBooths {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tierId': json['tierId'],
    'name': json['name'],
    'size': json['size'],
    'count': json['count'],
    'filled': json['filled'],
  };
}

export function GetWorldConventionStatusPageResponseBoothsToJSON(value?: GetWorldConventionStatusPageResponseBooths | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tierId': value.tierId,
    'name': value.name,
    'size': value.size,
    'count': value.count,
    'filled': value.filled,
  };
}

