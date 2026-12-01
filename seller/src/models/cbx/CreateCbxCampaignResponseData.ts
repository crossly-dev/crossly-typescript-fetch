import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxCampaignResponseData {
  campaignId: string;
  status: string;
}

export function CreateCbxCampaignResponseDataFromJSON(json: any): CreateCbxCampaignResponseData {
  return CreateCbxCampaignResponseDataFromJSONTyped(json, false);
}

export function CreateCbxCampaignResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCampaignResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'campaignId': json['campaignId'],
    'status': json['status'],
  };
}

export function CreateCbxCampaignResponseDataToJSON(value?: CreateCbxCampaignResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'campaignId': value.campaignId,
    'status': value.status,
  };
}

