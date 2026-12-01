import { exists, mapValues } from '../../runtime.ts';
/**
 * Buyer reviews (creation_reviews; games: world_game_ratings). null = none yet.
 */
export interface ListCreatorCreationsItemRating {
  average: number;
  count: number;
}

export function ListCreatorCreationsItemRatingFromJSON(json: any): ListCreatorCreationsItemRating {
  return ListCreatorCreationsItemRatingFromJSONTyped(json, false);
}

export function ListCreatorCreationsItemRatingFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorCreationsItemRating {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'average': json['average'],
    'count': json['count'],
  };
}

export function ListCreatorCreationsItemRatingToJSON(value?: ListCreatorCreationsItemRating | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'average': value.average,
    'count': value.count,
  };
}

