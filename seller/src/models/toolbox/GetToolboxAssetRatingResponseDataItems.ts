import { exists, mapValues } from '../../runtime.ts';
export interface GetToolboxAssetRatingResponseDataItems {
  id: string;
  stars: number;
  body: string;
  mine: boolean;
  createdAt: string;
  updatedAt: string;
}

export function GetToolboxAssetRatingResponseDataItemsFromJSON(json: any): GetToolboxAssetRatingResponseDataItems {
  return GetToolboxAssetRatingResponseDataItemsFromJSONTyped(json, false);
}

export function GetToolboxAssetRatingResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetToolboxAssetRatingResponseDataItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'stars': json['stars'],
    'body': json['body'],
    'mine': json['mine'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function GetToolboxAssetRatingResponseDataItemsToJSON(value?: GetToolboxAssetRatingResponseDataItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'stars': value.stars,
    'body': value.body,
    'mine': value.mine,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
  };
}

