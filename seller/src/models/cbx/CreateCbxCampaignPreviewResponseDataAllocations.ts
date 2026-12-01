import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxCampaignPreviewResponseDataAllocations {
  subjectId: string;
  weight: string;
  baseUnits: string;
}

export function CreateCbxCampaignPreviewResponseDataAllocationsFromJSON(json: any): CreateCbxCampaignPreviewResponseDataAllocations {
  return CreateCbxCampaignPreviewResponseDataAllocationsFromJSONTyped(json, false);
}

export function CreateCbxCampaignPreviewResponseDataAllocationsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCampaignPreviewResponseDataAllocations {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'subjectId': json['subjectId'],
    'weight': json['weight'],
    'baseUnits': json['baseUnits'],
  };
}

export function CreateCbxCampaignPreviewResponseDataAllocationsToJSON(value?: CreateCbxCampaignPreviewResponseDataAllocations | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'subjectId': value.subjectId,
    'weight': value.weight,
    'baseUnits': value.baseUnits,
  };
}

