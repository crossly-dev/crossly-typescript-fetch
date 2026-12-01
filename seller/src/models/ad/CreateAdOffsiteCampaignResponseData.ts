import { exists, mapValues } from '../../runtime.ts';
export interface CreateAdOffsiteCampaignResponseData {
  campaignId: string;
  network: string;
  status: string;
  creativeHeadline?: string | null;
  dailyBudgetCents: number;
}

export function CreateAdOffsiteCampaignResponseDataFromJSON(json: any): CreateAdOffsiteCampaignResponseData {
  return CreateAdOffsiteCampaignResponseDataFromJSONTyped(json, false);
}

export function CreateAdOffsiteCampaignResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAdOffsiteCampaignResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'campaignId': json['campaignId'],
    'network': json['network'],
    'status': json['status'],
    'creativeHeadline': !exists(json, 'creativeHeadline') ? undefined : json['creativeHeadline'],
    'dailyBudgetCents': json['dailyBudgetCents'],
  };
}

export function CreateAdOffsiteCampaignResponseDataToJSON(value?: CreateAdOffsiteCampaignResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'campaignId': value.campaignId,
    'network': value.network,
    'status': value.status,
    'creativeHeadline': value.creativeHeadline,
    'dailyBudgetCents': value.dailyBudgetCents,
  };
}

