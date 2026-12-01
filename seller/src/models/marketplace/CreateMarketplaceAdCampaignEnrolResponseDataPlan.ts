import { exists, mapValues } from '../../runtime.ts';
export interface CreateMarketplaceAdCampaignEnrolResponseDataPlan {
  platformListingId: string;
  listingId: string;
  title?: string | null;
  change: CreateMarketplaceAdCampaignEnrolResponseDataPlanChangeEnum;
  /**
   * The rate it is in at now (edit / remove), percent.
   */
  fromRatePct?: number | null;
  /**
   * The rate it would get (create / edit), percent; null = the campaign's default or a program with no rate.
   */
  ratePct?: number | null;
  priceCents?: number | null;
  /**
   * The ad fee one sale at `ratePct` would cost, cents.
   */
  adFeeCents: number;
  /**
   * The guard lowered the rate to what the margin allows.
   */
  lowered?: boolean | null;
  reason?: CreateMarketplaceAdCampaignEnrolResponseDataPlanReasonEnum;
  /**
   * below_floor: the highest rate that would clear the floor (null = none does).
   */
  maxRatePct?: number | null;
  floorCents?: number | null;
}

export enum CreateMarketplaceAdCampaignEnrolResponseDataPlanChangeEnum {
  Remove = 'remove',
  Skip = 'skip',
  Unchanged = 'unchanged',
  Create = 'create',
  Edit = 'edit'
}/**
*/
export enum CreateMarketplaceAdCampaignEnrolResponseDataPlanReasonEnum {
  NoPrice = 'no_price',
  NotSupported = 'not_supported',
  BelowFloor = 'below_floor',
  OtherCampaign = 'other_campaign'
}

export function CreateMarketplaceAdCampaignEnrolResponseDataPlanFromJSON(json: any): CreateMarketplaceAdCampaignEnrolResponseDataPlan {
  return CreateMarketplaceAdCampaignEnrolResponseDataPlanFromJSONTyped(json, false);
}

export function CreateMarketplaceAdCampaignEnrolResponseDataPlanFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketplaceAdCampaignEnrolResponseDataPlan {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'listingId': json['listingId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'change': json['change'],
    'fromRatePct': !exists(json, 'fromRatePct') ? undefined : json['fromRatePct'],
    'ratePct': !exists(json, 'ratePct') ? undefined : json['ratePct'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'adFeeCents': json['adFeeCents'],
    'lowered': !exists(json, 'lowered') ? undefined : json['lowered'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'maxRatePct': !exists(json, 'maxRatePct') ? undefined : json['maxRatePct'],
    'floorCents': !exists(json, 'floorCents') ? undefined : json['floorCents'],
  };
}

export function CreateMarketplaceAdCampaignEnrolResponseDataPlanToJSON(value?: CreateMarketplaceAdCampaignEnrolResponseDataPlan | null): any {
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
    'change': value.change,
    'fromRatePct': value.fromRatePct,
    'ratePct': value.ratePct,
    'priceCents': value.priceCents,
    'adFeeCents': value.adFeeCents,
    'lowered': value.lowered,
    'reason': value.reason,
    'maxRatePct': value.maxRatePct,
    'floorCents': value.floorCents,
  };
}

