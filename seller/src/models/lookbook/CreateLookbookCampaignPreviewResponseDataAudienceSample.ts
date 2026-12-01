import { exists, mapValues } from '../../runtime.ts';
export interface CreateLookbookCampaignPreviewResponseDataAudienceSample {
  email?: string | null;
  handle?: string | null;
  eligible: boolean;
  reason?: string | null;
}

export function CreateLookbookCampaignPreviewResponseDataAudienceSampleFromJSON(json: any): CreateLookbookCampaignPreviewResponseDataAudienceSample {
  return CreateLookbookCampaignPreviewResponseDataAudienceSampleFromJSONTyped(json, false);
}

export function CreateLookbookCampaignPreviewResponseDataAudienceSampleFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLookbookCampaignPreviewResponseDataAudienceSample {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'email': !exists(json, 'email') ? undefined : json['email'],
    'handle': !exists(json, 'handle') ? undefined : json['handle'],
    'eligible': json['eligible'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function CreateLookbookCampaignPreviewResponseDataAudienceSampleToJSON(value?: CreateLookbookCampaignPreviewResponseDataAudienceSample | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'email': value.email,
    'handle': value.handle,
    'eligible': value.eligible,
    'reason': value.reason,
  };
}

