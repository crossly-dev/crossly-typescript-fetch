import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialSceneAttentionResponseDataItems,
  GetSpatialSceneAttentionResponseDataItemsFromJSON,
  GetSpatialSceneAttentionResponseDataItemsFromJSONTyped,
  GetSpatialSceneAttentionResponseDataItemsToJSON,
} from './GetSpatialSceneAttentionResponseDataItems.ts';

export interface GetSpatialSceneAttentionResponseData {
  days: number;
  items: Array<GetSpatialSceneAttentionResponseDataItems>;
}

export function GetSpatialSceneAttentionResponseDataFromJSON(json: any): GetSpatialSceneAttentionResponseData {
  return GetSpatialSceneAttentionResponseDataFromJSONTyped(json, false);
}

export function GetSpatialSceneAttentionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneAttentionResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'days': json['days'],
    'items': ((json['items'] as Array<any>).map(GetSpatialSceneAttentionResponseDataItemsFromJSON)),
  };
}

export function GetSpatialSceneAttentionResponseDataToJSON(value?: GetSpatialSceneAttentionResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'days': value.days,
    'items': ((value.items as Array<any>).map(GetSpatialSceneAttentionResponseDataItemsToJSON)),
  };
}

