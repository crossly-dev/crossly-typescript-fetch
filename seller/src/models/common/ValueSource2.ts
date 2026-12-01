import { exists, mapValues } from '../../runtime.ts';
export interface ValueSource2 {
  value?: string | null;
  source: ValueSource2SourceEnum;
}

export enum ValueSource2SourceEnum {
  Default = 'default',
  Item = 'item',
  Catalog = 'catalog',
  Profile = 'profile'
}

export function ValueSource2FromJSON(json: any): ValueSource2 {
  return ValueSource2FromJSONTyped(json, false);
}

export function ValueSource2FromJSONTyped(json: any, ignoreDiscriminator: boolean): ValueSource2 {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'value': !exists(json, 'value') ? undefined : json['value'],
    'source': json['source'],
  };
}

export function ValueSource2ToJSON(value?: ValueSource2 | null): any {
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

