import { exists, mapValues } from '../../runtime.ts';
import {
  GetMarketplaceAdCampaignResponseDataVerbs,
  GetMarketplaceAdCampaignResponseDataVerbsFromJSON,
  GetMarketplaceAdCampaignResponseDataVerbsFromJSONTyped,
  GetMarketplaceAdCampaignResponseDataVerbsToJSON,
} from './GetMarketplaceAdCampaignResponseDataVerbs.ts';

export interface GetMarketplaceAdCampaignResponseData {
  kind: string;
  /**
   * The registry program's name (Promoted Listings General, Boosted listings …).
   */
  programLabel: string;
  listingsEnrolled: number;
  /**
   * Sales of enrolled listings while their ad ran, in the window.
   */
  salesWhilePromoted: number;
  salesWhilePromotedCents: number;
  /**
   * Cost-per-sale programs: those sales at each listing's rate. Null where the marketplace bills otherwise.
   */
  estAdFeesCents?: number | null;
  verbs: GetMarketplaceAdCampaignResponseDataVerbs;
  platform: string;
  id: string;
  name: string;
  program: GetMarketplaceAdCampaignResponseDataProgramEnum;
  fundingModel: string;
  status: string;
  ratePct?: number | null;
  dailyBudgetCents?: number | null;
  startsAt?: string | null;
  endsAt?: string | null;
  syncedAt: string;
}

export enum GetMarketplaceAdCampaignResponseDataProgramEnum {
  None = 'none',
  Bump = 'bump',
  Boost = 'boost',
  PromotedListingRate = 'promoted_listing_rate',
  CpcCampaign = 'cpc_campaign'
}

export function GetMarketplaceAdCampaignResponseDataFromJSON(json: any): GetMarketplaceAdCampaignResponseData {
  return GetMarketplaceAdCampaignResponseDataFromJSONTyped(json, false);
}

export function GetMarketplaceAdCampaignResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketplaceAdCampaignResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'programLabel': json['programLabel'],
    'listingsEnrolled': json['listingsEnrolled'],
    'salesWhilePromoted': json['salesWhilePromoted'],
    'salesWhilePromotedCents': json['salesWhilePromotedCents'],
    'estAdFeesCents': !exists(json, 'estAdFeesCents') ? undefined : json['estAdFeesCents'],
    'verbs': GetMarketplaceAdCampaignResponseDataVerbsFromJSON(json['verbs']),
    'platform': json['platform'],
    'id': json['id'],
    'name': json['name'],
    'program': json['program'],
    'fundingModel': json['fundingModel'],
    'status': json['status'],
    'ratePct': !exists(json, 'ratePct') ? undefined : json['ratePct'],
    'dailyBudgetCents': !exists(json, 'dailyBudgetCents') ? undefined : json['dailyBudgetCents'],
    'startsAt': !exists(json, 'startsAt') ? undefined : json['startsAt'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
    'syncedAt': json['syncedAt'],
  };
}

export function GetMarketplaceAdCampaignResponseDataToJSON(value?: GetMarketplaceAdCampaignResponseData | null): any {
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
  };
}

