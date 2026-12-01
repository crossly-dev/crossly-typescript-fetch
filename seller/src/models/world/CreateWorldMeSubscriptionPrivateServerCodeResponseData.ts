import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldMeSubscriptionPrivateServerCodeResponseData {
  code: string;
  placeId: string;
  expiresAt: string;
}

export function CreateWorldMeSubscriptionPrivateServerCodeResponseDataFromJSON(json: any): CreateWorldMeSubscriptionPrivateServerCodeResponseData {
  return CreateWorldMeSubscriptionPrivateServerCodeResponseDataFromJSONTyped(json, false);
}

export function CreateWorldMeSubscriptionPrivateServerCodeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldMeSubscriptionPrivateServerCodeResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'code': json['code'],
    'placeId': json['placeId'],
    'expiresAt': json['expiresAt'],
  };
}

export function CreateWorldMeSubscriptionPrivateServerCodeResponseDataToJSON(value?: CreateWorldMeSubscriptionPrivateServerCodeResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'code': value.code,
    'placeId': value.placeId,
    'expiresAt': value.expiresAt,
  };
}

