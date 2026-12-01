import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingCheckDuplicateResponseMatches {
  /**
   * What we'd offer to do about this match. A suggestion for which button to
   * feature — never a decision. All three actions stay available.
   */
  suggested: CreateListingCheckDuplicateResponseMatchesSuggestedEnum;
  /**
   * The variation group to ADD to, when the match already belongs to one.
   * Null means there is no group yet and choosing `variation` creates one from
   * the match plus the new listing. Without this the UI has to guess, and
   * guessing wrong means either a second group beside the first or a silent
   * no-op.
   */
  variationGroupId?: string | null;
  /**
   * The seller's existing listing this scan probably duplicates (null if the
   * match landed only on an inventory item with no listing row).
   */
  listingId?: string | null;
  /**
   * The inventory item behind that listing, when linked. Drives the
   * "View inventory" button.
   */
  inventoryItemId?: string | null;
  title: string;
  imageUrl?: string | null;
  matchType: CreateListingCheckDuplicateResponseMatchesMatchTypeEnum;
  /**
   * 0–1 confidence. Image matches report 1; title matches the similarity.
   */
  score: number;
}

export enum CreateListingCheckDuplicateResponseMatchesSuggestedEnum {
  Variation = 'variation',
  Restock = 'restock',
  Duplicate = 'duplicate'
}/**
*/
export enum CreateListingCheckDuplicateResponseMatchesMatchTypeEnum {
  Title = 'title',
  Image = 'image'
}

export function CreateListingCheckDuplicateResponseMatchesFromJSON(json: any): CreateListingCheckDuplicateResponseMatches {
  return CreateListingCheckDuplicateResponseMatchesFromJSONTyped(json, false);
}

export function CreateListingCheckDuplicateResponseMatchesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingCheckDuplicateResponseMatches {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'suggested': json['suggested'],
    'variationGroupId': !exists(json, 'variationGroupId') ? undefined : json['variationGroupId'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'title': json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'matchType': json['matchType'],
    'score': json['score'],
  };
}

export function CreateListingCheckDuplicateResponseMatchesToJSON(value?: CreateListingCheckDuplicateResponseMatches | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'suggested': value.suggested,
    'variationGroupId': value.variationGroupId,
    'listingId': value.listingId,
    'inventoryItemId': value.inventoryItemId,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'matchType': value.matchType,
    'score': value.score,
  };
}

