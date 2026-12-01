export enum CreateSponsoredAdCampaignRequestPlacementsItem {
  Search = 'search',
  Browse = 'browse',
  ProductPage = 'product_page',
  HomeRail = 'home_rail',
  WorldsSurface = 'worlds_surface',
  Storefront = 'storefront'
}

export function CreateSponsoredAdCampaignRequestPlacementsItemFromJSON(json: any): CreateSponsoredAdCampaignRequestPlacementsItem {
  return CreateSponsoredAdCampaignRequestPlacementsItemFromJSONTyped(json, false);
}

export function CreateSponsoredAdCampaignRequestPlacementsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSponsoredAdCampaignRequestPlacementsItem {
  return json as CreateSponsoredAdCampaignRequestPlacementsItem;
}

export function CreateSponsoredAdCampaignRequestPlacementsItemToJSON(value?: CreateSponsoredAdCampaignRequestPlacementsItem | null): any {
  return value as any;
}

