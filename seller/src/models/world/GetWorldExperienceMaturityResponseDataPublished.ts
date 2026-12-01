import { exists, mapValues } from '../../runtime.ts';
/**
 * The rating players see now.
 */
export interface GetWorldExperienceMaturityResponseDataPublished {
  rating: string;
  descriptors: Array<string>;
}

export function GetWorldExperienceMaturityResponseDataPublishedFromJSON(json: any): GetWorldExperienceMaturityResponseDataPublished {
  return GetWorldExperienceMaturityResponseDataPublishedFromJSONTyped(json, false);
}

export function GetWorldExperienceMaturityResponseDataPublishedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceMaturityResponseDataPublished {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rating': json['rating'],
    'descriptors': json['descriptors'],
  };
}

export function GetWorldExperienceMaturityResponseDataPublishedToJSON(value?: GetWorldExperienceMaturityResponseDataPublished | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rating': value.rating,
    'descriptors': value.descriptors,
  };
}

