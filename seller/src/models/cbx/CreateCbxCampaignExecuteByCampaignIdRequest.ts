import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxCampaignExecuteByCampaignIdRequest {
  /**
   * Makes a retried execution a no-op rather than a second payout.
   */
  executionKey: string;
}

export function CreateCbxCampaignExecuteByCampaignIdRequestFromJSON(json: any): CreateCbxCampaignExecuteByCampaignIdRequest {
  return CreateCbxCampaignExecuteByCampaignIdRequestFromJSONTyped(json, false);
}

export function CreateCbxCampaignExecuteByCampaignIdRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCampaignExecuteByCampaignIdRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'executionKey': json['executionKey'],
  };
}

export function CreateCbxCampaignExecuteByCampaignIdRequestToJSON(value?: CreateCbxCampaignExecuteByCampaignIdRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'executionKey': value.executionKey,
  };
}

