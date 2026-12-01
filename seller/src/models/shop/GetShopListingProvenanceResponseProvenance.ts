import { exists, mapValues } from '../../runtime.ts';
import {
  GetShopListingProvenanceResponseProvenanceStories,
  GetShopListingProvenanceResponseProvenanceStoriesFromJSON,
  GetShopListingProvenanceResponseProvenanceStoriesFromJSONTyped,
  GetShopListingProvenanceResponseProvenanceStoriesToJSON,
} from './GetShopListingProvenanceResponseProvenanceStories.ts';

export interface GetShopListingProvenanceResponseProvenance {
  label: string;
  /**
   * Owners on Crossly, the current one included.
   */
  owners: number;
  /**
   * When it was first bought here.
   */
  since: string;
  /**
   * Owners' notes, oldest first: the month they bought it and what they said. Never who.
   */
  stories: Array<GetShopListingProvenanceResponseProvenanceStories>;
}

export function GetShopListingProvenanceResponseProvenanceFromJSON(json: any): GetShopListingProvenanceResponseProvenance {
  return GetShopListingProvenanceResponseProvenanceFromJSONTyped(json, false);
}

export function GetShopListingProvenanceResponseProvenanceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShopListingProvenanceResponseProvenance {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': json['label'],
    'owners': json['owners'],
    'since': json['since'],
    'stories': ((json['stories'] as Array<any>).map(GetShopListingProvenanceResponseProvenanceStoriesFromJSON)),
  };
}

export function GetShopListingProvenanceResponseProvenanceToJSON(value?: GetShopListingProvenanceResponseProvenance | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'owners': value.owners,
    'since': value.since,
    'stories': ((value.stories as Array<any>).map(GetShopListingProvenanceResponseProvenanceStoriesToJSON)),
  };
}

