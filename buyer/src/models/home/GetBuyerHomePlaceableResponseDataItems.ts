import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerHomePlaceableResponseDataItemsRef,
  GetBuyerHomePlaceableResponseDataItemsRefFromJSON,
  GetBuyerHomePlaceableResponseDataItemsRefFromJSONTyped,
  GetBuyerHomePlaceableResponseDataItemsRefToJSON,
} from './GetBuyerHomePlaceableResponseDataItemsRef.ts';

export interface GetBuyerHomePlaceableResponseDataItems {
  ref: GetBuyerHomePlaceableResponseDataItemsRef;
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

export function GetBuyerHomePlaceableResponseDataItemsFromJSON(json: any): GetBuyerHomePlaceableResponseDataItems {
  return GetBuyerHomePlaceableResponseDataItemsFromJSONTyped(json, false);
}

export function GetBuyerHomePlaceableResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerHomePlaceableResponseDataItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ref': GetBuyerHomePlaceableResponseDataItemsRefFromJSON(json['ref']),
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

export function GetBuyerHomePlaceableResponseDataItemsToJSON(value?: GetBuyerHomePlaceableResponseDataItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ref': GetBuyerHomePlaceableResponseDataItemsRefToJSON(value.ref),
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

