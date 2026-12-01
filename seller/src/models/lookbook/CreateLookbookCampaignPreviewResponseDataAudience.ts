import { exists, mapValues } from '../../runtime.ts';
import {
  CreateLookbookCampaignPreviewResponseDataAudienceSample,
  CreateLookbookCampaignPreviewResponseDataAudienceSampleFromJSON,
  CreateLookbookCampaignPreviewResponseDataAudienceSampleFromJSONTyped,
  CreateLookbookCampaignPreviewResponseDataAudienceSampleToJSON,
} from './CreateLookbookCampaignPreviewResponseDataAudienceSample.ts';

export interface CreateLookbookCampaignPreviewResponseDataAudience {
  total: number;
  eligible: number;
  skipped: { [key: string]: any; };
  sample: Array<CreateLookbookCampaignPreviewResponseDataAudienceSample>;
}

export function CreateLookbookCampaignPreviewResponseDataAudienceFromJSON(json: any): CreateLookbookCampaignPreviewResponseDataAudience {
  return CreateLookbookCampaignPreviewResponseDataAudienceFromJSONTyped(json, false);
}

export function CreateLookbookCampaignPreviewResponseDataAudienceFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLookbookCampaignPreviewResponseDataAudience {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'total': json['total'],
    'eligible': json['eligible'],
    'skipped': json['skipped'],
    'sample': ((json['sample'] as Array<any>).map(CreateLookbookCampaignPreviewResponseDataAudienceSampleFromJSON)),
  };
}

export function CreateLookbookCampaignPreviewResponseDataAudienceToJSON(value?: CreateLookbookCampaignPreviewResponseDataAudience | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'total': value.total,
    'eligible': value.eligible,
    'skipped': value.skipped,
    'sample': ((value.sample as Array<any>).map(CreateLookbookCampaignPreviewResponseDataAudienceSampleToJSON)),
  };
}

