import { exists, mapValues } from '../../runtime.ts';
export interface ListingProposalResponseDataItems {
  id: string;
  listingId: string;
  listingTitle?: string | null;
  field: ListingProposalResponseDataItemsFieldEnum;
  status: ListingProposalResponseDataItemsStatusEnum;
  reason?: string | null;
  /**
   * The revision history's change set that applied it (its Undo).
   */
  changeSetId?: string | null;
  decidedAt?: string | null;
}

export enum ListingProposalResponseDataItemsFieldEnum {
  Brand = 'brand',
  Description = 'description',
  Condition = 'condition',
  Size = 'size',
  Tags = 'tags',
  Title = 'title',
  Price = 'price',
  Colors = 'colors'
}/**
*/
export enum ListingProposalResponseDataItemsStatusEnum {
  Pending = 'pending',
  Failed = 'failed',
  Applied = 'applied',
  Rejected = 'rejected',
  Blocked = 'blocked'
}

export function ListingProposalResponseDataItemsFromJSON(json: any): ListingProposalResponseDataItems {
  return ListingProposalResponseDataItemsFromJSONTyped(json, false);
}

export function ListingProposalResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListingProposalResponseDataItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'listingId': json['listingId'],
    'listingTitle': !exists(json, 'listingTitle') ? undefined : json['listingTitle'],
    'field': json['field'],
    'status': json['status'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'changeSetId': !exists(json, 'changeSetId') ? undefined : json['changeSetId'],
    'decidedAt': !exists(json, 'decidedAt') ? undefined : json['decidedAt'],
  };
}

export function ListingProposalResponseDataItemsToJSON(value?: ListingProposalResponseDataItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'listingId': value.listingId,
    'listingTitle': value.listingTitle,
    'field': value.field,
    'status': value.status,
    'reason': value.reason,
    'changeSetId': value.changeSetId,
    'decidedAt': value.decidedAt,
  };
}

