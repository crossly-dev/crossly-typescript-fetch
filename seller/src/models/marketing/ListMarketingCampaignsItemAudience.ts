import { exists, mapValues } from '../../runtime.ts';
export interface ListMarketingCampaignsItemAudience {
  kind: string;
  segmentId?: string;
}

export function ListMarketingCampaignsItemAudienceFromJSON(json: any): ListMarketingCampaignsItemAudience {
  return ListMarketingCampaignsItemAudienceFromJSONTyped(json, false);
}

export function ListMarketingCampaignsItemAudienceFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketingCampaignsItemAudience {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'segmentId': !exists(json, 'segmentId') ? undefined : json['segmentId'],
  };
}

export function ListMarketingCampaignsItemAudienceToJSON(value?: ListMarketingCampaignsItemAudience | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'segmentId': value.segmentId,
  };
}

