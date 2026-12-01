export enum CreateBrandingDropPublishResponseDataConfigAccessModesItem {
  Public = 'public',
  Followers = 'followers',
  LoyaltyTier = 'loyalty_tier',
  WholesaleBuyers = 'wholesale_buyers',
  TokenHolders = 'token_holders',
  Invite = 'invite',
  VerifiedBuyers = 'verified_buyers'
}

export function CreateBrandingDropPublishResponseDataConfigAccessModesItemFromJSON(json: any): CreateBrandingDropPublishResponseDataConfigAccessModesItem {
  return CreateBrandingDropPublishResponseDataConfigAccessModesItemFromJSONTyped(json, false);
}

export function CreateBrandingDropPublishResponseDataConfigAccessModesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropPublishResponseDataConfigAccessModesItem {
  return json as CreateBrandingDropPublishResponseDataConfigAccessModesItem;
}

export function CreateBrandingDropPublishResponseDataConfigAccessModesItemToJSON(value?: CreateBrandingDropPublishResponseDataConfigAccessModesItem | null): any {
  return value as any;
}

