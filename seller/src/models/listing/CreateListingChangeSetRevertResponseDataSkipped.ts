import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingChangeSetRevertResponseDataSkipped {
  listingId: string;
  field: CreateListingChangeSetRevertResponseDataSkippedFieldEnum;
}

export enum CreateListingChangeSetRevertResponseDataSkippedFieldEnum {
  Brand = 'brand',
  Description = 'description',
  Category = 'category',
  Images = 'images',
  Sku = 'sku',
  Quantity = 'quantity',
  Condition = 'condition',
  Size = 'size',
  Color = 'color',
  Tags = 'tags',
  Title = 'title',
  Price = 'price'
}

export function CreateListingChangeSetRevertResponseDataSkippedFromJSON(json: any): CreateListingChangeSetRevertResponseDataSkipped {
  return CreateListingChangeSetRevertResponseDataSkippedFromJSONTyped(json, false);
}

export function CreateListingChangeSetRevertResponseDataSkippedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingChangeSetRevertResponseDataSkipped {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'field': json['field'],
  };
}

export function CreateListingChangeSetRevertResponseDataSkippedToJSON(value?: CreateListingChangeSetRevertResponseDataSkipped | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'field': value.field,
  };
}

