import { exists, mapValues } from '../../runtime.ts';
import {
  CreateLookbookCampaignPreviewResponseDataAudience,
  CreateLookbookCampaignPreviewResponseDataAudienceFromJSON,
  CreateLookbookCampaignPreviewResponseDataAudienceFromJSONTyped,
  CreateLookbookCampaignPreviewResponseDataAudienceToJSON,
} from './CreateLookbookCampaignPreviewResponseDataAudience.ts';

export interface CreateLookbookCampaignPreviewResponseData {
  audience: CreateLookbookCampaignPreviewResponseDataAudience;
  subject: string;
  html: string;
  text: string;
  from: string;
}

export function CreateLookbookCampaignPreviewResponseDataFromJSON(json: any): CreateLookbookCampaignPreviewResponseData {
  return CreateLookbookCampaignPreviewResponseDataFromJSONTyped(json, false);
}

export function CreateLookbookCampaignPreviewResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLookbookCampaignPreviewResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'audience': CreateLookbookCampaignPreviewResponseDataAudienceFromJSON(json['audience']),
    'subject': json['subject'],
    'html': json['html'],
    'text': json['text'],
    'from': json['from'],
  };
}

export function CreateLookbookCampaignPreviewResponseDataToJSON(value?: CreateLookbookCampaignPreviewResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'audience': CreateLookbookCampaignPreviewResponseDataAudienceToJSON(value.audience),
    'subject': value.subject,
    'html': value.html,
    'text': value.text,
    'from': value.from,
  };
}

