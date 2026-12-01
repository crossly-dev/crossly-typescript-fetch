import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldGameByGameResponseDataRating {
  rating: GetWorldGameByGameResponseDataRatingRatingEnum;
  label: string;
  /**
   * What raised the rating (IARC-style descriptors from the creator's questionnaire).
   */
  descriptors: Array<string>;
  /**
   * Interactive elements: "Users interact", "In-experience purchases".
   */
  notices: Array<string>;
}

export enum GetWorldGameByGameResponseDataRatingRatingEnum {
  Everyone = 'everyone',
  Teen = 'teen',
  Mature = 'mature'
}

export function GetWorldGameByGameResponseDataRatingFromJSON(json: any): GetWorldGameByGameResponseDataRating {
  return GetWorldGameByGameResponseDataRatingFromJSONTyped(json, false);
}

export function GetWorldGameByGameResponseDataRatingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameByGameResponseDataRating {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rating': json['rating'],
    'label': json['label'],
    'descriptors': json['descriptors'],
    'notices': json['notices'],
  };
}

export function GetWorldGameByGameResponseDataRatingToJSON(value?: GetWorldGameByGameResponseDataRating | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rating': value.rating,
    'label': value.label,
    'descriptors': value.descriptors,
    'notices': value.notices,
  };
}

