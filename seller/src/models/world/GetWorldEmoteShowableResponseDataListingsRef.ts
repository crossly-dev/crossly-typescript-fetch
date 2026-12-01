import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldEmoteShowableResponseDataListingsRef {
  kind: GetWorldEmoteShowableResponseDataListingsRefKindEnum;
  id: string;
}

export enum GetWorldEmoteShowableResponseDataListingsRefKindEnum {
  Listing = 'listing',
  Collection = 'collection'
}

export function GetWorldEmoteShowableResponseDataListingsRefFromJSON(json: any): GetWorldEmoteShowableResponseDataListingsRef {
  return GetWorldEmoteShowableResponseDataListingsRefFromJSONTyped(json, false);
}

export function GetWorldEmoteShowableResponseDataListingsRefFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldEmoteShowableResponseDataListingsRef {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'id': json['id'],
  };
}

export function GetWorldEmoteShowableResponseDataListingsRefToJSON(value?: GetWorldEmoteShowableResponseDataListingsRef | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'id': value.id,
  };
}

