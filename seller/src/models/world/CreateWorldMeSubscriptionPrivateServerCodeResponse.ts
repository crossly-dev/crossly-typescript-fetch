import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldMeSubscriptionPrivateServerCodeResponseData,
  CreateWorldMeSubscriptionPrivateServerCodeResponseDataFromJSON,
  CreateWorldMeSubscriptionPrivateServerCodeResponseDataFromJSONTyped,
  CreateWorldMeSubscriptionPrivateServerCodeResponseDataToJSON,
} from './CreateWorldMeSubscriptionPrivateServerCodeResponseData.ts';

export interface CreateWorldMeSubscriptionPrivateServerCodeResponse {
  data: CreateWorldMeSubscriptionPrivateServerCodeResponseData;
}

export function CreateWorldMeSubscriptionPrivateServerCodeResponseFromJSON(json: any): CreateWorldMeSubscriptionPrivateServerCodeResponse {
  return CreateWorldMeSubscriptionPrivateServerCodeResponseFromJSONTyped(json, false);
}

export function CreateWorldMeSubscriptionPrivateServerCodeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldMeSubscriptionPrivateServerCodeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldMeSubscriptionPrivateServerCodeResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldMeSubscriptionPrivateServerCodeResponseToJSON(value?: CreateWorldMeSubscriptionPrivateServerCodeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldMeSubscriptionPrivateServerCodeResponseDataToJSON(value.data),
  };
}

