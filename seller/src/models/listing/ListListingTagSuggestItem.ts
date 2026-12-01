import { exists, mapValues } from '../../runtime.ts';
export interface ListListingTagSuggestItem {
  tag: string;
  known: boolean;
}

export function ListListingTagSuggestItemFromJSON(json: any): ListListingTagSuggestItem {
  return ListListingTagSuggestItemFromJSONTyped(json, false);
}

export function ListListingTagSuggestItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingTagSuggestItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tag': json['tag'],
    'known': json['known'],
  };
}

export function ListListingTagSuggestItemToJSON(value?: ListListingTagSuggestItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tag': value.tag,
    'known': value.known,
  };
}

