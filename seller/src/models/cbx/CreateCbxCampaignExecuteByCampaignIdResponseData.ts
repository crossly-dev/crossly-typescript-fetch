import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxCampaignExecuteByCampaignIdResponseData {
  paidCount: number;
  paidBaseUnits: string;
}

export function CreateCbxCampaignExecuteByCampaignIdResponseDataFromJSON(json: any): CreateCbxCampaignExecuteByCampaignIdResponseData {
  return CreateCbxCampaignExecuteByCampaignIdResponseDataFromJSONTyped(json, false);
}

export function CreateCbxCampaignExecuteByCampaignIdResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCampaignExecuteByCampaignIdResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'paidCount': json['paidCount'],
    'paidBaseUnits': json['paidBaseUnits'],
  };
}

export function CreateCbxCampaignExecuteByCampaignIdResponseDataToJSON(value?: CreateCbxCampaignExecuteByCampaignIdResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'paidCount': value.paidCount,
    'paidBaseUnits': value.paidBaseUnits,
  };
}

