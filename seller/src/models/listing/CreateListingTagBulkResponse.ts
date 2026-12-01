import { exists, mapValues } from '../../runtime.ts';
import {
  ListListingTagsItem,
  ListListingTagsItemFromJSON,
  ListListingTagsItemFromJSONTyped,
  ListListingTagsItemToJSON,
} from './ListListingTagsItem.ts';

export interface CreateListingTagBulkResponse {
  /**
   * Listings of the caller among `listingIds`.
   */
  matched: number;
  /**
   * Listings whose tags change (dry run) or changed.
   */
  changed: number;
  /**
   * Listings that hit the per-listing cap, so some added tags were left off.
   */
  capped: number;
  /**
   * The tags on the matched listings before the edit, most used first.
   */
  selectionTags: Array<ListListingTagsItem>;
  dryRun: boolean;
}

export function CreateListingTagBulkResponseFromJSON(json: any): CreateListingTagBulkResponse {
  return CreateListingTagBulkResponseFromJSONTyped(json, false);
}

export function CreateListingTagBulkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingTagBulkResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'matched': json['matched'],
    'changed': json['changed'],
    'capped': json['capped'],
    'selectionTags': ((json['selectionTags'] as Array<any>).map(ListListingTagsItemFromJSON)),
    'dryRun': json['dryRun'],
  };
}

export function CreateListingTagBulkResponseToJSON(value?: CreateListingTagBulkResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'matched': value.matched,
    'changed': value.changed,
    'capped': value.capped,
    'selectionTags': ((value.selectionTags as Array<any>).map(ListListingTagsItemToJSON)),
    'dryRun': value.dryRun,
  };
}

