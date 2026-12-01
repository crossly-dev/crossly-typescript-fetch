export enum GetSponsoredAdBillingResponseDataAccountRailsEffectiveItem {
  Cash = 'cash',
  Cbx = 'cbx'
}

export function GetSponsoredAdBillingResponseDataAccountRailsEffectiveItemFromJSON(json: any): GetSponsoredAdBillingResponseDataAccountRailsEffectiveItem {
  return GetSponsoredAdBillingResponseDataAccountRailsEffectiveItemFromJSONTyped(json, false);
}

export function GetSponsoredAdBillingResponseDataAccountRailsEffectiveItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingResponseDataAccountRailsEffectiveItem {
  return json as GetSponsoredAdBillingResponseDataAccountRailsEffectiveItem;
}

export function GetSponsoredAdBillingResponseDataAccountRailsEffectiveItemToJSON(value?: GetSponsoredAdBillingResponseDataAccountRailsEffectiveItem | null): any {
  return value as any;
}

