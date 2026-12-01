import { exists, mapValues } from '../../runtime.ts';
export interface CreateMarketingCampaignPreviewResponseDataProblems {
  index: number;
  problem: string;
}

export function CreateMarketingCampaignPreviewResponseDataProblemsFromJSON(json: any): CreateMarketingCampaignPreviewResponseDataProblems {
  return CreateMarketingCampaignPreviewResponseDataProblemsFromJSONTyped(json, false);
}

export function CreateMarketingCampaignPreviewResponseDataProblemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketingCampaignPreviewResponseDataProblems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'index': json['index'],
    'problem': json['problem'],
  };
}

export function CreateMarketingCampaignPreviewResponseDataProblemsToJSON(value?: CreateMarketingCampaignPreviewResponseDataProblems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'index': value.index,
    'problem': value.problem,
  };
}

