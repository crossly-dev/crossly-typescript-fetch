import { exists, mapValues } from '../../runtime.ts';
export interface UpdateListingAdCampaignRequest {
  name?: string;
  dailyBudgetCents?: number;
  endsAt?: string | null;
  status?: UpdateListingAdCampaignRequestStatusEnum;
}

export enum UpdateListingAdCampaignRequestStatusEnum {
  Paused = 'paused',
  Running = 'running',
  Ended = 'ended'
}

export function UpdateListingAdCampaignRequestFromJSON(json: any): UpdateListingAdCampaignRequest {
  return UpdateListingAdCampaignRequestFromJSONTyped(json, false);
}

export function UpdateListingAdCampaignRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingAdCampaignRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'dailyBudgetCents': !exists(json, 'dailyBudgetCents') ? undefined : json['dailyBudgetCents'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
    'status': !exists(json, 'status') ? undefined : json['status'],
  };
}

export function UpdateListingAdCampaignRequestToJSON(value?: UpdateListingAdCampaignRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'dailyBudgetCents': value.dailyBudgetCents,
    'endsAt': value.endsAt,
    'status': value.status,
  };
}

