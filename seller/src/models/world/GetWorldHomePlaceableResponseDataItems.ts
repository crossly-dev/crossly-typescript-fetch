import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldHomePlaceableResponseDataItemsRef,
  GetWorldHomePlaceableResponseDataItemsRefFromJSON,
  GetWorldHomePlaceableResponseDataItemsRefFromJSONTyped,
  GetWorldHomePlaceableResponseDataItemsRefToJSON,
} from './GetWorldHomePlaceableResponseDataItemsRef.ts';

export interface GetWorldHomePlaceableResponseDataItems {
  ref: GetWorldHomePlaceableResponseDataItemsRef;
  title: string;
  imageUrl?: string | null;
  grade?: string | null;
  listed: boolean;
  model?: string | null;
  crossly?: boolean | null;
  space?: string | null;
  market?: string | null;
  object?: string | null;
}

export function GetWorldHomePlaceableResponseDataItemsFromJSON(json: any): GetWorldHomePlaceableResponseDataItems {
  return GetWorldHomePlaceableResponseDataItemsFromJSONTyped(json, false);
}

export function GetWorldHomePlaceableResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHomePlaceableResponseDataItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ref': GetWorldHomePlaceableResponseDataItemsRefFromJSON(json['ref']),
    'title': json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'grade': !exists(json, 'grade') ? undefined : json['grade'],
    'listed': json['listed'],
    'model': !exists(json, 'model') ? undefined : json['model'],
    'crossly': !exists(json, 'crossly') ? undefined : json['crossly'],
    'space': !exists(json, 'space') ? undefined : json['space'],
    'market': !exists(json, 'market') ? undefined : json['market'],
    'object': !exists(json, 'object') ? undefined : json['object'],
  };
}

export function GetWorldHomePlaceableResponseDataItemsToJSON(value?: GetWorldHomePlaceableResponseDataItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ref': GetWorldHomePlaceableResponseDataItemsRefToJSON(value.ref),
    'title': value.title,
    'imageUrl': value.imageUrl,
    'grade': value.grade,
    'listed': value.listed,
    'model': value.model,
    'crossly': value.crossly,
    'space': value.space,
    'market': value.market,
    'object': value.object,
  };
}

