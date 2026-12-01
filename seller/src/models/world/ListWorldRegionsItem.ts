import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldRegionsItem {
  region: string;
  probeUrl: string;
}

export function ListWorldRegionsItemFromJSON(json: any): ListWorldRegionsItem {
  return ListWorldRegionsItemFromJSONTyped(json, false);
}

export function ListWorldRegionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldRegionsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'region': json['region'],
    'probeUrl': json['probeUrl'],
  };
}

export function ListWorldRegionsItemToJSON(value?: ListWorldRegionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'region': value.region,
    'probeUrl': value.probeUrl,
  };
}

