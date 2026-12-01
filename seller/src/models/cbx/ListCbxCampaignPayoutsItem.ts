import { exists, mapValues } from '../../runtime.ts';
export interface ListCbxCampaignPayoutsItem {
  subjectId: string;
  weight: string;
  baseUnits: string;
  createdAt: Date;
}

export function ListCbxCampaignPayoutsItemFromJSON(json: any): ListCbxCampaignPayoutsItem {
  return ListCbxCampaignPayoutsItemFromJSONTyped(json, false);
}

export function ListCbxCampaignPayoutsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCbxCampaignPayoutsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'subjectId': json['subjectId'],
    'weight': json['weight'],
    'baseUnits': json['baseUnits'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function ListCbxCampaignPayoutsItemToJSON(value?: ListCbxCampaignPayoutsItem | null): any {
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
    'createdAt': (value.createdAt.toISOString()),
  };
}

