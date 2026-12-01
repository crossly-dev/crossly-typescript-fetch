import { exists, mapValues } from '../../runtime.ts';
export interface GetToolboxAssetRatingResponseDataMine {
  id: string;
  stars: number;
  body: string;
  mine: boolean;
  createdAt: string;
  updatedAt: string;
}

export function GetToolboxAssetRatingResponseDataMineFromJSON(json: any): GetToolboxAssetRatingResponseDataMine {
  return GetToolboxAssetRatingResponseDataMineFromJSONTyped(json, false);
}

export function GetToolboxAssetRatingResponseDataMineFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetToolboxAssetRatingResponseDataMine {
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

export function GetToolboxAssetRatingResponseDataMineToJSON(value?: GetToolboxAssetRatingResponseDataMine | null): any {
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

