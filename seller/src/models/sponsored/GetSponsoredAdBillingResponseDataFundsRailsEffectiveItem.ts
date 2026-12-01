export enum GetSponsoredAdBillingResponseDataFundsRailsEffectiveItem {
  Cash = 'cash',
  Cbx = 'cbx'
}

export function GetSponsoredAdBillingResponseDataFundsRailsEffectiveItemFromJSON(json: any): GetSponsoredAdBillingResponseDataFundsRailsEffectiveItem {
  return GetSponsoredAdBillingResponseDataFundsRailsEffectiveItemFromJSONTyped(json, false);
}

export function GetSponsoredAdBillingResponseDataFundsRailsEffectiveItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingResponseDataFundsRailsEffectiveItem {
  return json as GetSponsoredAdBillingResponseDataFundsRailsEffectiveItem;
}

export function GetSponsoredAdBillingResponseDataFundsRailsEffectiveItemToJSON(value?: GetSponsoredAdBillingResponseDataFundsRailsEffectiveItem | null): any {
  return value as any;
}

