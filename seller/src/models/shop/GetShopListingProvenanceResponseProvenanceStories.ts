import { exists, mapValues } from '../../runtime.ts';
export interface GetShopListingProvenanceResponseProvenanceStories {
  since: string;
  story: string;
}

export function GetShopListingProvenanceResponseProvenanceStoriesFromJSON(json: any): GetShopListingProvenanceResponseProvenanceStories {
  return GetShopListingProvenanceResponseProvenanceStoriesFromJSONTyped(json, false);
}

export function GetShopListingProvenanceResponseProvenanceStoriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShopListingProvenanceResponseProvenanceStories {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'since': json['since'],
    'story': json['story'],
  };
}

export function GetShopListingProvenanceResponseProvenanceStoriesToJSON(value?: GetShopListingProvenanceResponseProvenanceStories | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'since': value.since,
    'story': value.story,
  };
}

