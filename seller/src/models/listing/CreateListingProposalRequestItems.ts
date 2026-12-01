import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingProposalRequestItems {
  listingId: string;
  field: CreateListingProposalRequestItemsFieldEnum;
  after: any | null;
}

export enum CreateListingProposalRequestItemsFieldEnum {
  Brand = 'brand',
  Description = 'description',
  Condition = 'condition',
  Size = 'size',
  Tags = 'tags',
  Title = 'title',
  Price = 'price',
  Colors = 'colors'
}

export function CreateListingProposalRequestItemsFromJSON(json: any): CreateListingProposalRequestItems {
  return CreateListingProposalRequestItemsFromJSONTyped(json, false);
}

export function CreateListingProposalRequestItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingProposalRequestItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'field': json['field'],
    'after': json['after'],
  };
}

export function CreateListingProposalRequestItemsToJSON(value?: CreateListingProposalRequestItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'field': value.field,
    'after': value.after,
  };
}

