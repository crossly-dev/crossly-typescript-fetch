export enum GetAutomationActivityResponseDataNextItemsActionsItem {
  Relist = 'relist',
  Bump = 'bump',
  OfferSent = 'offer_sent',
  SelfShare = 'self_share',
  CommunityShare = 'community_share',
  PartyShare = 'party_share',
  Follow = 'follow',
  Unfollow = 'unfollow'
}

export function GetAutomationActivityResponseDataNextItemsActionsItemFromJSON(json: any): GetAutomationActivityResponseDataNextItemsActionsItem {
  return GetAutomationActivityResponseDataNextItemsActionsItemFromJSONTyped(json, false);
}

export function GetAutomationActivityResponseDataNextItemsActionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationActivityResponseDataNextItemsActionsItem {
  return json as GetAutomationActivityResponseDataNextItemsActionsItem;
}

export function GetAutomationActivityResponseDataNextItemsActionsItemToJSON(value?: GetAutomationActivityResponseDataNextItemsActionsItem | null): any {
  return value as any;
}

