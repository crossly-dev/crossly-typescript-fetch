import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldMatureVerifyResponseData {
  alreadyVerified: boolean;
  verificationId?: string;
  clientSecret?: string | null;
  url?: string | null;
}

export function CreateWorldMatureVerifyResponseDataFromJSON(json: any): CreateWorldMatureVerifyResponseData {
  return CreateWorldMatureVerifyResponseDataFromJSONTyped(json, false);
}

export function CreateWorldMatureVerifyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldMatureVerifyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'alreadyVerified': json['alreadyVerified'],
    'verificationId': !exists(json, 'verificationId') ? undefined : json['verificationId'],
    'clientSecret': !exists(json, 'clientSecret') ? undefined : json['clientSecret'],
    'url': !exists(json, 'url') ? undefined : json['url'],
  };
}

export function CreateWorldMatureVerifyResponseDataToJSON(value?: CreateWorldMatureVerifyResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'alreadyVerified': value.alreadyVerified,
    'verificationId': value.verificationId,
    'clientSecret': value.clientSecret,
    'url': value.url,
  };
}

