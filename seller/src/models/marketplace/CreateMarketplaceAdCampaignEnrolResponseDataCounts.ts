import { exists, mapValues } from '../../runtime.ts';
export interface CreateMarketplaceAdCampaignEnrolResponseDataCounts {
  remove: number;
  skip: number;
  unchanged: number;
  create: number;
  edit: number;
}

export function CreateMarketplaceAdCampaignEnrolResponseDataCountsFromJSON(json: any): CreateMarketplaceAdCampaignEnrolResponseDataCounts {
  return CreateMarketplaceAdCampaignEnrolResponseDataCountsFromJSONTyped(json, false);
}

export function CreateMarketplaceAdCampaignEnrolResponseDataCountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketplaceAdCampaignEnrolResponseDataCounts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'remove': json['remove'],
    'skip': json['skip'],
    'unchanged': json['unchanged'],
    'create': json['create'],
    'edit': json['edit'],
  };
}

export function CreateMarketplaceAdCampaignEnrolResponseDataCountsToJSON(value?: CreateMarketplaceAdCampaignEnrolResponseDataCounts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'remove': value.remove,
    'skip': value.skip,
    'unchanged': value.unchanged,
    'create': value.create,
    'edit': value.edit,
  };
}

