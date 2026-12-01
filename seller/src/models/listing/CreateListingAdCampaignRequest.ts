import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingAdCampaignRequest {
  program: CreateListingAdCampaignRequestProgramEnum;
  name: string;
  ratePct?: number;
  dailyBudgetCents?: number;
  startsAt?: string;
  endsAt?: string;
  /**
   * The program's other registry fields by key (weeklyBudgetCents, durationDays …).
   */
  fields?: { [key: string]: any; };
}

export enum CreateListingAdCampaignRequestProgramEnum {
  Bump = 'bump',
  Boost = 'boost',
  PromotedListingRate = 'promoted_listing_rate',
  CpcCampaign = 'cpc_campaign'
}

export function CreateListingAdCampaignRequestFromJSON(json: any): CreateListingAdCampaignRequest {
  return CreateListingAdCampaignRequestFromJSONTyped(json, false);
}

export function CreateListingAdCampaignRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingAdCampaignRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'program': json['program'],
    'name': json['name'],
    'ratePct': !exists(json, 'ratePct') ? undefined : json['ratePct'],
    'dailyBudgetCents': !exists(json, 'dailyBudgetCents') ? undefined : json['dailyBudgetCents'],
    'startsAt': !exists(json, 'startsAt') ? undefined : json['startsAt'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
    'fields': !exists(json, 'fields') ? undefined : json['fields'],
  };
}

export function CreateListingAdCampaignRequestToJSON(value?: CreateListingAdCampaignRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'program': value.program,
    'name': value.name,
    'ratePct': value.ratePct,
    'dailyBudgetCents': value.dailyBudgetCents,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'fields': value.fields,
  };
}

