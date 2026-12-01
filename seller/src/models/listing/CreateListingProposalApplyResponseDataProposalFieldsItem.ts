export enum CreateListingProposalApplyResponseDataProposalFieldsItem {
  Description = 'description',
  Tags = 'tags',
  Title = 'title',
  Specifics = 'specifics'
}

export function CreateListingProposalApplyResponseDataProposalFieldsItemFromJSON(json: any): CreateListingProposalApplyResponseDataProposalFieldsItem {
  return CreateListingProposalApplyResponseDataProposalFieldsItemFromJSONTyped(json, false);
}

export function CreateListingProposalApplyResponseDataProposalFieldsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingProposalApplyResponseDataProposalFieldsItem {
  return json as CreateListingProposalApplyResponseDataProposalFieldsItem;
}

export function CreateListingProposalApplyResponseDataProposalFieldsItemToJSON(value?: CreateListingProposalApplyResponseDataProposalFieldsItem | null): any {
  return value as any;
}

