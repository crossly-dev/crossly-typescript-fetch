export enum ListListingProposalsItemFieldsItem {
  Description = 'description',
  Tags = 'tags',
  Title = 'title',
  Specifics = 'specifics'
}

export function ListListingProposalsItemFieldsItemFromJSON(json: any): ListListingProposalsItemFieldsItem {
  return ListListingProposalsItemFieldsItemFromJSONTyped(json, false);
}

export function ListListingProposalsItemFieldsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingProposalsItemFieldsItem {
  return json as ListListingProposalsItemFieldsItem;
}

export function ListListingProposalsItemFieldsItemToJSON(value?: ListListingProposalsItemFieldsItem | null): any {
  return value as any;
}

