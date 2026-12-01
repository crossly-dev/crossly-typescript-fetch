import { exists, mapValues } from '../../runtime.ts';
export interface ValueSource {
  value?: number | null;
  source: ValueSourceSourceEnum;
}

export enum ValueSourceSourceEnum {
  Default = 'default',
  Item = 'item',
  Catalog = 'catalog',
  Profile = 'profile'
}

export function ValueSourceFromJSON(json: any): ValueSource {
  return ValueSourceFromJSONTyped(json, false);
}

export function ValueSourceFromJSONTyped(json: any, ignoreDiscriminator: boolean): ValueSource {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'value': !exists(json, 'value') ? undefined : json['value'],
    'source': json['source'],
  };
}

export function ValueSourceToJSON(value?: ValueSource | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'value': value.value,
    'source': value.source,
  };
}

