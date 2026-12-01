export enum ListingProposalResponseDataFieldsItem {
  Description = 'description',
  Tags = 'tags',
  Title = 'title',
  Specifics = 'specifics'
}

export function ListingProposalResponseDataFieldsItemFromJSON(json: any): ListingProposalResponseDataFieldsItem {
  return ListingProposalResponseDataFieldsItemFromJSONTyped(json, false);
}

export function ListingProposalResponseDataFieldsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListingProposalResponseDataFieldsItem {
  return json as ListingProposalResponseDataFieldsItem;
}

export function ListingProposalResponseDataFieldsItemToJSON(value?: ListingProposalResponseDataFieldsItem | null): any {
  return value as any;
}

