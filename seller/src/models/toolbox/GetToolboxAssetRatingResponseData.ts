import { exists, mapValues } from '../../runtime.ts';
import {
  GetToolboxAssetRatingResponseDataBreakdown,
  GetToolboxAssetRatingResponseDataBreakdownFromJSON,
  GetToolboxAssetRatingResponseDataBreakdownFromJSONTyped,
  GetToolboxAssetRatingResponseDataBreakdownToJSON,
} from './GetToolboxAssetRatingResponseDataBreakdown.ts';
import {
  GetToolboxAssetRatingResponseDataItems,
  GetToolboxAssetRatingResponseDataItemsFromJSON,
  GetToolboxAssetRatingResponseDataItemsFromJSONTyped,
  GetToolboxAssetRatingResponseDataItemsToJSON,
} from './GetToolboxAssetRatingResponseDataItems.ts';
import {
  GetToolboxAssetRatingResponseDataMine,
  GetToolboxAssetRatingResponseDataMineFromJSON,
  GetToolboxAssetRatingResponseDataMineFromJSONTyped,
  GetToolboxAssetRatingResponseDataMineToJSON,
} from './GetToolboxAssetRatingResponseDataMine.ts';

export interface GetToolboxAssetRatingResponseData {
  average?: number | null;
  count: number;
  breakdown: GetToolboxAssetRatingResponseDataBreakdown;
  mine?: GetToolboxAssetRatingResponseDataMine | null;
  canRate: boolean;
  items: Array<GetToolboxAssetRatingResponseDataItems>;
}

export function GetToolboxAssetRatingResponseDataFromJSON(json: any): GetToolboxAssetRatingResponseData {
  return GetToolboxAssetRatingResponseDataFromJSONTyped(json, false);
}

export function GetToolboxAssetRatingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetToolboxAssetRatingResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'average': !exists(json, 'average') ? undefined : json['average'],
    'count': json['count'],
    'breakdown': GetToolboxAssetRatingResponseDataBreakdownFromJSON(json['breakdown']),
    'mine': !exists(json, 'mine') ? undefined : GetToolboxAssetRatingResponseDataMineFromJSON(json['mine']),
    'canRate': json['canRate'],
    'items': ((json['items'] as Array<any>).map(GetToolboxAssetRatingResponseDataItemsFromJSON)),
  };
}

export function GetToolboxAssetRatingResponseDataToJSON(value?: GetToolboxAssetRatingResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'average': value.average,
    'count': value.count,
    'breakdown': GetToolboxAssetRatingResponseDataBreakdownToJSON(value.breakdown),
    'mine': GetToolboxAssetRatingResponseDataMineToJSON(value.mine),
    'canRate': value.canRate,
    'items': ((value.items as Array<any>).map(GetToolboxAssetRatingResponseDataItemsToJSON)),
  };
}

