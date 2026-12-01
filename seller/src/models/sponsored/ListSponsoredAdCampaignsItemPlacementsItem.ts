export enum ListSponsoredAdCampaignsItemPlacementsItem {
  Search = 'search',
  Storefront = 'storefront',
  Browse = 'browse',
  ProductPage = 'product_page',
  HomeRail = 'home_rail',
  WorldsSurface = 'worlds_surface'
}

export function ListSponsoredAdCampaignsItemPlacementsItemFromJSON(json: any): ListSponsoredAdCampaignsItemPlacementsItem {
  return ListSponsoredAdCampaignsItemPlacementsItemFromJSONTyped(json, false);
}

export function ListSponsoredAdCampaignsItemPlacementsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSponsoredAdCampaignsItemPlacementsItem {
  return json as ListSponsoredAdCampaignsItemPlacementsItem;
}

export function ListSponsoredAdCampaignsItemPlacementsItemToJSON(value?: ListSponsoredAdCampaignsItemPlacementsItem | null): any {
  return value as any;
}

