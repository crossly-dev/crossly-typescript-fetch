import { exists, mapValues } from '../../runtime.ts';
export interface CreateMarketingCampaignPreviewRequest {
  edits?: any | null;
}

export function CreateMarketingCampaignPreviewRequestFromJSON(json: any): CreateMarketingCampaignPreviewRequest {
  return CreateMarketingCampaignPreviewRequestFromJSONTyped(json, false);
}

export function CreateMarketingCampaignPreviewRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketingCampaignPreviewRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'edits': !exists(json, 'edits') ? undefined : json['edits'],
  };
}

export function CreateMarketingCampaignPreviewRequestToJSON(value?: CreateMarketingCampaignPreviewRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'edits': value.edits,
  };
}

