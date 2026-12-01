import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3CollectionTraitResponseTraits,
  GetWeb3CollectionTraitResponseTraitsFromJSON,
  GetWeb3CollectionTraitResponseTraitsFromJSONTyped,
  GetWeb3CollectionTraitResponseTraitsToJSON,
} from './GetWeb3CollectionTraitResponseTraits.ts';

export interface GetWeb3CollectionTraitResponse {
  total?: number | null;
  traits: Array<GetWeb3CollectionTraitResponseTraits>;
}

export function GetWeb3CollectionTraitResponseFromJSON(json: any): GetWeb3CollectionTraitResponse {
  return GetWeb3CollectionTraitResponseFromJSONTyped(json, false);
}

export function GetWeb3CollectionTraitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CollectionTraitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'total': !exists(json, 'total') ? undefined : json['total'],
    'traits': ((json['traits'] as Array<any>).map(GetWeb3CollectionTraitResponseTraitsFromJSON)),
  };
}

export function GetWeb3CollectionTraitResponseToJSON(value?: GetWeb3CollectionTraitResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'total': value.total,
    'traits': ((value.traits as Array<any>).map(GetWeb3CollectionTraitResponseTraitsToJSON)),
  };
}

