import { exists, mapValues } from '../../runtime.ts';
export interface ListListingChangeSetsItemSample {
  listingId: string;
  title?: string | null;
}

export function ListListingChangeSetsItemSampleFromJSON(json: any): ListListingChangeSetsItemSample {
  return ListListingChangeSetsItemSampleFromJSONTyped(json, false);
}

export function ListListingChangeSetsItemSampleFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingChangeSetsItemSample {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
  };
}

export function ListListingChangeSetsItemSampleToJSON(value?: ListListingChangeSetsItemSample | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'title': value.title,
  };
}

