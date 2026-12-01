export enum SponsoredAdCampaignResponseDataPlacementsItem {
  Search = 'search',
  Storefront = 'storefront',
  Browse = 'browse',
  ProductPage = 'product_page',
  HomeRail = 'home_rail',
  WorldsSurface = 'worlds_surface'
}

export function SponsoredAdCampaignResponseDataPlacementsItemFromJSON(json: any): SponsoredAdCampaignResponseDataPlacementsItem {
  return SponsoredAdCampaignResponseDataPlacementsItemFromJSONTyped(json, false);
}

export function SponsoredAdCampaignResponseDataPlacementsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): SponsoredAdCampaignResponseDataPlacementsItem {
  return json as SponsoredAdCampaignResponseDataPlacementsItem;
}

export function SponsoredAdCampaignResponseDataPlacementsItemToJSON(value?: SponsoredAdCampaignResponseDataPlacementsItem | null): any {
  return value as any;
}

