import { exists, mapValues } from '../../runtime.ts';
export interface UpdateToolboxAssetRatingMineRequest {
  stars: number;
  body?: string;
}

export function UpdateToolboxAssetRatingMineRequestFromJSON(json: any): UpdateToolboxAssetRatingMineRequest {
  return UpdateToolboxAssetRatingMineRequestFromJSONTyped(json, false);
}

export function UpdateToolboxAssetRatingMineRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateToolboxAssetRatingMineRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'stars': json['stars'],
    'body': !exists(json, 'body') ? undefined : json['body'],
  };
}

export function UpdateToolboxAssetRatingMineRequestToJSON(value?: UpdateToolboxAssetRatingMineRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'stars': value.stars,
    'body': value.body,
  };
}

