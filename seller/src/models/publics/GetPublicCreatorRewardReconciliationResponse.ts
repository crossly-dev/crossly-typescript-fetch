import { exists, mapValues } from '../../runtime.ts';
import {
  GetPublicCreatorRewardReconciliationResponseData,
  GetPublicCreatorRewardReconciliationResponseDataFromJSON,
  GetPublicCreatorRewardReconciliationResponseDataFromJSONTyped,
  GetPublicCreatorRewardReconciliationResponseDataToJSON,
} from './GetPublicCreatorRewardReconciliationResponseData.ts';

export interface GetPublicCreatorRewardReconciliationResponse {
  data: GetPublicCreatorRewardReconciliationResponseData;
}

export function GetPublicCreatorRewardReconciliationResponseFromJSON(json: any): GetPublicCreatorRewardReconciliationResponse {
  return GetPublicCreatorRewardReconciliationResponseFromJSONTyped(json, false);
}

export function GetPublicCreatorRewardReconciliationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPublicCreatorRewardReconciliationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetPublicCreatorRewardReconciliationResponseDataFromJSON(json['data']),
  };
}

export function GetPublicCreatorRewardReconciliationResponseToJSON(value?: GetPublicCreatorRewardReconciliationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetPublicCreatorRewardReconciliationResponseDataToJSON(value.data),
  };
}

