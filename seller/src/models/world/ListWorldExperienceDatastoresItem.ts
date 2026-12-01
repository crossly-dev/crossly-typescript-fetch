import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldExperienceDatastoresItem {
  store: string;
  keys: number;
  bytes: number;
  updatedAt?: string | null;
}

export function ListWorldExperienceDatastoresItemFromJSON(json: any): ListWorldExperienceDatastoresItem {
  return ListWorldExperienceDatastoresItemFromJSONTyped(json, false);
}

export function ListWorldExperienceDatastoresItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceDatastoresItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'store': json['store'],
    'keys': json['keys'],
    'bytes': json['bytes'],
    'updatedAt': !exists(json, 'updatedAt') ? undefined : json['updatedAt'],
  };
}

export function ListWorldExperienceDatastoresItemToJSON(value?: ListWorldExperienceDatastoresItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'store': value.store,
    'keys': value.keys,
    'bytes': value.bytes,
    'updatedAt': value.updatedAt,
  };
}

