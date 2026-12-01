import { exists, mapValues } from '../../runtime.ts';
export interface ListMarketplaceAdCampaignCandidatesItem {
  platformListingId: string;
  listingId: string;
  title?: string | null;
  thumbnail?: string | null;
  priceCents?: number | null;
  /**
   * In ANOTHER campaign of the same program (joining this one moves it).
   */
  otherCampaignId?: string | null;
}

export function ListMarketplaceAdCampaignCandidatesItemFromJSON(json: any): ListMarketplaceAdCampaignCandidatesItem {
  return ListMarketplaceAdCampaignCandidatesItemFromJSONTyped(json, false);
}

export function ListMarketplaceAdCampaignCandidatesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketplaceAdCampaignCandidatesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'listingId': json['listingId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'thumbnail': !exists(json, 'thumbnail') ? undefined : json['thumbnail'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'otherCampaignId': !exists(json, 'otherCampaignId') ? undefined : json['otherCampaignId'],
  };
}

export function ListMarketplaceAdCampaignCandidatesItemToJSON(value?: ListMarketplaceAdCampaignCandidatesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingId': value.platformListingId,
    'listingId': value.listingId,
    'title': value.title,
    'thumbnail': value.thumbnail,
    'priceCents': value.priceCents,
    'otherCampaignId': value.otherCampaignId,
  };
}

