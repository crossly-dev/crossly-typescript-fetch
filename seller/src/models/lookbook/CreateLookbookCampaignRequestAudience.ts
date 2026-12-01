import { exists, mapValues } from '../../runtime.ts';
export interface CreateLookbookCampaignRequestAudience {
  kind: CreateLookbookCampaignRequestAudienceKindEnum;
}

export enum CreateLookbookCampaignRequestAudienceKindEnum {
  Repeat = 'repeat',
  All = 'all',
  Segment = 'segment',
  Subscribers = 'subscribers',
  Handles = 'handles'
}

export function CreateLookbookCampaignRequestAudienceFromJSON(json: any): CreateLookbookCampaignRequestAudience {
  return CreateLookbookCampaignRequestAudienceFromJSONTyped(json, false);
}

export function CreateLookbookCampaignRequestAudienceFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLookbookCampaignRequestAudience {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
  };
}

export function CreateLookbookCampaignRequestAudienceToJSON(value?: CreateLookbookCampaignRequestAudience | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
  };
}

