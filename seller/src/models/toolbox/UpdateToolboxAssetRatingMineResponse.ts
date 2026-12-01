import { exists, mapValues } from '../../runtime.ts';
import {
  GetToolboxAssetRatingResponseDataItems,
  GetToolboxAssetRatingResponseDataItemsFromJSON,
  GetToolboxAssetRatingResponseDataItemsFromJSONTyped,
  GetToolboxAssetRatingResponseDataItemsToJSON,
} from './GetToolboxAssetRatingResponseDataItems.ts';

export interface UpdateToolboxAssetRatingMineResponse {
  data: GetToolboxAssetRatingResponseDataItems;
}

export function UpdateToolboxAssetRatingMineResponseFromJSON(json: any): UpdateToolboxAssetRatingMineResponse {
  return UpdateToolboxAssetRatingMineResponseFromJSONTyped(json, false);
}

export function UpdateToolboxAssetRatingMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateToolboxAssetRatingMineResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetToolboxAssetRatingResponseDataItemsFromJSON(json['data']),
  };
}

export function UpdateToolboxAssetRatingMineResponseToJSON(value?: UpdateToolboxAssetRatingMineResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetToolboxAssetRatingResponseDataItemsToJSON(value.data),
  };
}

