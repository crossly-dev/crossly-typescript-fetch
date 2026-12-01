export enum ListBrandingDropsItemConfigAccessModesItem {
  Public = 'public',
  Followers = 'followers',
  LoyaltyTier = 'loyalty_tier',
  WholesaleBuyers = 'wholesale_buyers',
  TokenHolders = 'token_holders',
  Invite = 'invite',
  VerifiedBuyers = 'verified_buyers'
}

export function ListBrandingDropsItemConfigAccessModesItemFromJSON(json: any): ListBrandingDropsItemConfigAccessModesItem {
  return ListBrandingDropsItemConfigAccessModesItemFromJSONTyped(json, false);
}

export function ListBrandingDropsItemConfigAccessModesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigAccessModesItem {
  return json as ListBrandingDropsItemConfigAccessModesItem;
}

export function ListBrandingDropsItemConfigAccessModesItemToJSON(value?: ListBrandingDropsItemConfigAccessModesItem | null): any {
  return value as any;
}

