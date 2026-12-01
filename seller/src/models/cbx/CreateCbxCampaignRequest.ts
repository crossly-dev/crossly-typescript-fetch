import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxCampaignRequestEligibility,
  CreateCbxCampaignRequestEligibilityFromJSON,
  CreateCbxCampaignRequestEligibilityFromJSONTyped,
  CreateCbxCampaignRequestEligibilityToJSON,
} from './CreateCbxCampaignRequestEligibility.ts';
import {
  CreateCbxCampaignRequestWeighting,
  CreateCbxCampaignRequestWeightingFromJSON,
  CreateCbxCampaignRequestWeightingFromJSONTyped,
  CreateCbxCampaignRequestWeightingToJSON,
} from './CreateCbxCampaignRequestWeighting.ts';

export interface CreateCbxCampaignRequest {
  name: string;
  budgetBaseUnits: any | null;
  windowStart: string;
  windowEnd: string;
  weighting: CreateCbxCampaignRequestWeighting;
  sponsorAccountId?: string;
  eligibility?: CreateCbxCampaignRequestEligibility;
}

export function CreateCbxCampaignRequestFromJSON(json: any): CreateCbxCampaignRequest {
  return CreateCbxCampaignRequestFromJSONTyped(json, false);
}

export function CreateCbxCampaignRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCampaignRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'budgetBaseUnits': json['budgetBaseUnits'],
    'windowStart': json['windowStart'],
    'windowEnd': json['windowEnd'],
    'weighting': CreateCbxCampaignRequestWeightingFromJSON(json['weighting']),
    'sponsorAccountId': !exists(json, 'sponsorAccountId') ? undefined : json['sponsorAccountId'],
    'eligibility': !exists(json, 'eligibility') ? undefined : CreateCbxCampaignRequestEligibilityFromJSON(json['eligibility']),
  };
}

export function CreateCbxCampaignRequestToJSON(value?: CreateCbxCampaignRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'budgetBaseUnits': value.budgetBaseUnits,
    'windowStart': value.windowStart,
    'windowEnd': value.windowEnd,
    'weighting': CreateCbxCampaignRequestWeightingToJSON(value.weighting),
    'sponsorAccountId': value.sponsorAccountId,
    'eligibility': CreateCbxCampaignRequestEligibilityToJSON(value.eligibility),
  };
}

