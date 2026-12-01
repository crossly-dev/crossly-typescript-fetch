import { exists, mapValues } from '../../runtime.ts';
export interface ListListingAdPlatformsItemPrograms {
  kind: ListListingAdPlatformsItemProgramsKindEnum;
  label: string;
  /**
   * `listing` = each listing is added on its own; `shop` = one shop-wide program the seller turns on (Poshmark Recurring Boost).
   */
  scope: ListListingAdPlatformsItemProgramsScopeEnum;
  /**
   * How the marketplace charges: a % of the sale, per click, a flat boost or a paid bump.
   */
  fundingModel: ListListingAdPlatformsItemProgramsFundingModelEnum;
  campaignFields: Array<{ [key: string]: any; }>;
  listingFields: Array<{ [key: string]: any; }>;
}

export enum ListListingAdPlatformsItemProgramsKindEnum {
  None = 'none',
  Bump = 'bump',
  Boost = 'boost',
  PromotedListingRate = 'promoted_listing_rate',
  CpcCampaign = 'cpc_campaign'
}/**
*/
export enum ListListingAdPlatformsItemProgramsScopeEnum {
  Listing = 'listing',
  Shop = 'shop'
}/**
*/
export enum ListListingAdPlatformsItemProgramsFundingModelEnum {
  Bump = 'bump',
  Boost = 'boost',
  Cps = 'cps',
  Cpc = 'cpc'
}

export function ListListingAdPlatformsItemProgramsFromJSON(json: any): ListListingAdPlatformsItemPrograms {
  return ListListingAdPlatformsItemProgramsFromJSONTyped(json, false);
}

export function ListListingAdPlatformsItemProgramsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingAdPlatformsItemPrograms {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'label': json['label'],
    'scope': json['scope'],
    'fundingModel': json['fundingModel'],
    'campaignFields': json['campaignFields'],
    'listingFields': json['listingFields'],
  };
}

export function ListListingAdPlatformsItemProgramsToJSON(value?: ListListingAdPlatformsItemPrograms | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'label': value.label,
    'scope': value.scope,
    'fundingModel': value.fundingModel,
    'campaignFields': value.campaignFields,
    'listingFields': value.listingFields,
  };
}

