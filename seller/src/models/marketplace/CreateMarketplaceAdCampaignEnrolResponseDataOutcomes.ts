import { exists, mapValues } from '../../runtime.ts';
export interface CreateMarketplaceAdCampaignEnrolResponseDataOutcomes {
  platformListingId: string;
  change: CreateMarketplaceAdCampaignEnrolResponseDataOutcomesChangeEnum;
  ok: boolean;
  status?: string | null;
  error?: string | null;
}

export enum CreateMarketplaceAdCampaignEnrolResponseDataOutcomesChangeEnum {
  Remove = 'remove',
  Create = 'create',
  Edit = 'edit'
}

export function CreateMarketplaceAdCampaignEnrolResponseDataOutcomesFromJSON(json: any): CreateMarketplaceAdCampaignEnrolResponseDataOutcomes {
  return CreateMarketplaceAdCampaignEnrolResponseDataOutcomesFromJSONTyped(json, false);
}

export function CreateMarketplaceAdCampaignEnrolResponseDataOutcomesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketplaceAdCampaignEnrolResponseDataOutcomes {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'change': json['change'],
    'ok': json['ok'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'error': !exists(json, 'error') ? undefined : json['error'],
  };
}

export function CreateMarketplaceAdCampaignEnrolResponseDataOutcomesToJSON(value?: CreateMarketplaceAdCampaignEnrolResponseDataOutcomes | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingId': value.platformListingId,
    'change': value.change,
    'ok': value.ok,
    'status': value.status,
    'error': value.error,
  };
}

