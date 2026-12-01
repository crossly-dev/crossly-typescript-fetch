import { exists, mapValues } from '../../runtime.ts';
export interface ListListingTagsItem {
  tag: string;
  count: number;
}

export function ListListingTagsItemFromJSON(json: any): ListListingTagsItem {
  return ListListingTagsItemFromJSONTyped(json, false);
}

export function ListListingTagsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingTagsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tag': json['tag'],
    'count': json['count'],
  };
}

export function ListListingTagsItemToJSON(value?: ListListingTagsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tag': value.tag,
    'count': value.count,
  };
}

