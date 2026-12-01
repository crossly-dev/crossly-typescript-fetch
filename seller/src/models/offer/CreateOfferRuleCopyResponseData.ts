import { exists, mapValues } from '../../runtime.ts';
export interface CreateOfferRuleCopyResponseData {
  platform: string;
  status: CreateOfferRuleCopyResponseDataStatusEnum;
  ruleSetId?: string | null;
  message?: string | null;
}

export enum CreateOfferRuleCopyResponseDataStatusEnum {
  Created = 'created',
  Unsupported = 'unsupported',
  Exists = 'exists',
  Updated = 'updated',
  Invalid = 'invalid'
}

export function CreateOfferRuleCopyResponseDataFromJSON(json: any): CreateOfferRuleCopyResponseData {
  return CreateOfferRuleCopyResponseDataFromJSONTyped(json, false);
}

export function CreateOfferRuleCopyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOfferRuleCopyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'status': json['status'],
    'ruleSetId': !exists(json, 'ruleSetId') ? undefined : json['ruleSetId'],
    'message': !exists(json, 'message') ? undefined : json['message'],
  };
}

export function CreateOfferRuleCopyResponseDataToJSON(value?: CreateOfferRuleCopyResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'status': value.status,
    'ruleSetId': value.ruleSetId,
    'message': value.message,
  };
}

