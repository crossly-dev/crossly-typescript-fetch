export enum CreateListingProposalRequestGenerateFieldsItem {
  Description = 'description',
  Tags = 'tags',
  Title = 'title',
  Specifics = 'specifics'
}

export function CreateListingProposalRequestGenerateFieldsItemFromJSON(json: any): CreateListingProposalRequestGenerateFieldsItem {
  return CreateListingProposalRequestGenerateFieldsItemFromJSONTyped(json, false);
}

export function CreateListingProposalRequestGenerateFieldsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingProposalRequestGenerateFieldsItem {
  return json as CreateListingProposalRequestGenerateFieldsItem;
}

export function CreateListingProposalRequestGenerateFieldsItemToJSON(value?: CreateListingProposalRequestGenerateFieldsItem | null): any {
  return value as any;
}

