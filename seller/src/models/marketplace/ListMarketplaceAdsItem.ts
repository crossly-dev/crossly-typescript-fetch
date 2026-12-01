import { exists, mapValues } from '../../runtime.ts';
import {
  GetMarketplaceAdCampaignResponseDataVerbs,
  GetMarketplaceAdCampaignResponseDataVerbsFromJSON,
  GetMarketplaceAdCampaignResponseDataVerbsFromJSONTyped,
  GetMarketplaceAdCampaignResponseDataVerbsToJSON,
} from './GetMarketplaceAdCampaignResponseDataVerbs.ts';

export interface ListMarketplaceAdsItem {
  kind: string;
  /**
   * The registry program's name (Promoted Listings General, Boosted listings …).
   */
  programLabel?: string;
  listingsEnrolled?: number;
  /**
   * Sales of enrolled listings while their ad ran, in the window.
   */
  salesWhilePromoted?: number;
  salesWhilePromotedCents?: number;
  /**
   * Cost-per-sale programs: those sales at each listing's rate. Null where the marketplace bills otherwise.
   */
  estAdFeesCents?: number | null;
  verbs?: GetMarketplaceAdCampaignResponseDataVerbs;
  platform: string;
  id?: string;
  name?: string;
  program?: ListMarketplaceAdsItemProgramEnum;
  fundingModel?: string;
  status?: string;
  ratePct?: number | null;
  dailyBudgetCents?: number | null;
  startsAt?: string | null;
  endsAt?: string | null;
  syncedAt?: string;
  state?: ListMarketplaceAdsItemStateEnum;
  /**
   * The marketplace's programs by name.
   */
  programs?: Array<string>;
  uxPath?: string | null;
  note?: string | null;
}

export enum ListMarketplaceAdsItemProgramEnum {
  None = 'none',
  Bump = 'bump',
  Boost = 'boost',
  PromotedListingRate = 'promoted_listing_rate',
  CpcCampaign = 'cpc_campaign'
}/**
*/
export enum ListMarketplaceAdsItemStateEnum {
  Error = 'error',
  NotConnected = 'not_connected',
  NotSupported = 'not_supported',
  NeedsCapture = 'needs_capture'
}

export function ListMarketplaceAdsItemFromJSON(json: any): ListMarketplaceAdsItem {
  return ListMarketplaceAdsItemFromJSONTyped(json, false);
}

export function ListMarketplaceAdsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketplaceAdsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'programLabel': !exists(json, 'programLabel') ? undefined : json['programLabel'],
    'listingsEnrolled': !exists(json, 'listingsEnrolled') ? undefined : json['listingsEnrolled'],
    'salesWhilePromoted': !exists(json, 'salesWhilePromoted') ? undefined : json['salesWhilePromoted'],
    'salesWhilePromotedCents': !exists(json, 'salesWhilePromotedCents') ? undefined : json['salesWhilePromotedCents'],
    'estAdFeesCents': !exists(json, 'estAdFeesCents') ? undefined : json['estAdFeesCents'],
    'verbs': !exists(json, 'verbs') ? undefined : GetMarketplaceAdCampaignResponseDataVerbsFromJSON(json['verbs']),
    'platform': json['platform'],
    'id': !exists(json, 'id') ? undefined : json['id'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'program': !exists(json, 'program') ? undefined : json['program'],
    'fundingModel': !exists(json, 'fundingModel') ? undefined : json['fundingModel'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'ratePct': !exists(json, 'ratePct') ? undefined : json['ratePct'],
    'dailyBudgetCents': !exists(json, 'dailyBudgetCents') ? undefined : json['dailyBudgetCents'],
    'startsAt': !exists(json, 'startsAt') ? undefined : json['startsAt'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
    'syncedAt': !exists(json, 'syncedAt') ? undefined : json['syncedAt'],
    'state': !exists(json, 'state') ? undefined : json['state'],
    'programs': !exists(json, 'programs') ? undefined : json['programs'],
    'uxPath': !exists(json, 'uxPath') ? undefined : json['uxPath'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function ListMarketplaceAdsItemToJSON(value?: ListMarketplaceAdsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'programLabel': value.programLabel,
    'listingsEnrolled': value.listingsEnrolled,
    'salesWhilePromoted': value.salesWhilePromoted,
    'salesWhilePromotedCents': value.salesWhilePromotedCents,
    'estAdFeesCents': value.estAdFeesCents,
    'verbs': GetMarketplaceAdCampaignResponseDataVerbsToJSON(value.verbs),
    'platform': value.platform,
    'id': value.id,
    'name': value.name,
    'program': value.program,
    'fundingModel': value.fundingModel,
    'status': value.status,
    'ratePct': value.ratePct,
    'dailyBudgetCents': value.dailyBudgetCents,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'syncedAt': value.syncedAt,
    'state': value.state,
    'programs': value.programs,
    'uxPath': value.uxPath,
    'note': value.note,
  };
}

