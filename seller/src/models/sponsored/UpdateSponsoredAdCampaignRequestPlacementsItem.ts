export enum UpdateSponsoredAdCampaignRequestPlacementsItem {
  Search = 'search',
  Browse = 'browse',
  ProductPage = 'product_page',
  HomeRail = 'home_rail',
  WorldsSurface = 'worlds_surface',
  Storefront = 'storefront'
}

export function UpdateSponsoredAdCampaignRequestPlacementsItemFromJSON(json: any): UpdateSponsoredAdCampaignRequestPlacementsItem {
  return UpdateSponsoredAdCampaignRequestPlacementsItemFromJSONTyped(json, false);
}

export function UpdateSponsoredAdCampaignRequestPlacementsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSponsoredAdCampaignRequestPlacementsItem {
  return json as UpdateSponsoredAdCampaignRequestPlacementsItem;
}

export function UpdateSponsoredAdCampaignRequestPlacementsItemToJSON(value?: UpdateSponsoredAdCampaignRequestPlacementsItem | null): any {
  return value as any;
}

