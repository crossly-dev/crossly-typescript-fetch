import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldGameRatingRequest {
  stars: number;
}

export function CreateWorldGameRatingRequestFromJSON(json: any): CreateWorldGameRatingRequest {
  return CreateWorldGameRatingRequestFromJSONTyped(json, false);
}

export function CreateWorldGameRatingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGameRatingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'stars': json['stars'],
  };
}

export function CreateWorldGameRatingRequestToJSON(value?: CreateWorldGameRatingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'stars': value.stars,
  };
}

