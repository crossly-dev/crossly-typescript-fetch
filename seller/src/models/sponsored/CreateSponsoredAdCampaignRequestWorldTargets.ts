import { exists, mapValues } from '../../runtime.ts';
export interface CreateSponsoredAdCampaignRequestWorldTargets {
  kind: CreateSponsoredAdCampaignRequestWorldTargetsKindEnum;
  id: string;
  bidCents?: number | null;
  status?: CreateSponsoredAdCampaignRequestWorldTargetsStatusEnum;
}

export enum CreateSponsoredAdCampaignRequestWorldTargetsKindEnum {
  Showroom = 'showroom',
  Convention = 'convention'
}/**
*/
export enum CreateSponsoredAdCampaignRequestWorldTargetsStatusEnum {
  Active = 'active',
  Paused = 'paused'
}

export function CreateSponsoredAdCampaignRequestWorldTargetsFromJSON(json: any): CreateSponsoredAdCampaignRequestWorldTargets {
  return CreateSponsoredAdCampaignRequestWorldTargetsFromJSONTyped(json, false);
}

export function CreateSponsoredAdCampaignRequestWorldTargetsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSponsoredAdCampaignRequestWorldTargets {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'id': json['id'],
    'bidCents': !exists(json, 'bidCents') ? undefined : json['bidCents'],
    'status': !exists(json, 'status') ? undefined : json['status'],
  };
}

export function CreateSponsoredAdCampaignRequestWorldTargetsToJSON(value?: CreateSponsoredAdCampaignRequestWorldTargets | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'id': value.id,
    'bidCents': value.bidCents,
    'status': value.status,
  };
}

