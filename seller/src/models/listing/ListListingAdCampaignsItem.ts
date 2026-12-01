import { exists, mapValues } from '../../runtime.ts';
export interface ListListingAdCampaignsItem {
  platform: string;
  id: string;
  name: string;
  program: ListListingAdCampaignsItemProgramEnum;
  fundingModel: string;
  status: string;
  ratePct?: number | null;
  dailyBudgetCents?: number | null;
  startsAt?: string | null;
  endsAt?: string | null;
  syncedAt: string;
}

export enum ListListingAdCampaignsItemProgramEnum {
  None = 'none',
  Bump = 'bump',
  Boost = 'boost',
  PromotedListingRate = 'promoted_listing_rate',
  CpcCampaign = 'cpc_campaign'
}

export function ListListingAdCampaignsItemFromJSON(json: any): ListListingAdCampaignsItem {
  return ListListingAdCampaignsItemFromJSONTyped(json, false);
}

export function ListListingAdCampaignsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingAdCampaignsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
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

export function ListListingAdCampaignsItemToJSON(value?: ListListingAdCampaignsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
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

