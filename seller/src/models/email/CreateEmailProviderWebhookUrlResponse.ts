import { exists, mapValues } from '../../runtime.ts';
import {
  CreateEmailProviderWebhookUrlResponseData,
  CreateEmailProviderWebhookUrlResponseDataFromJSON,
  CreateEmailProviderWebhookUrlResponseDataFromJSONTyped,
  CreateEmailProviderWebhookUrlResponseDataToJSON,
} from './CreateEmailProviderWebhookUrlResponseData.ts';

export interface CreateEmailProviderWebhookUrlResponse {
  data: CreateEmailProviderWebhookUrlResponseData;
}

export function CreateEmailProviderWebhookUrlResponseFromJSON(json: any): CreateEmailProviderWebhookUrlResponse {
  return CreateEmailProviderWebhookUrlResponseFromJSONTyped(json, false);
}

export function CreateEmailProviderWebhookUrlResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateEmailProviderWebhookUrlResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateEmailProviderWebhookUrlResponseDataFromJSON(json['data']),
  };
}

export function CreateEmailProviderWebhookUrlResponseToJSON(value?: CreateEmailProviderWebhookUrlResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateEmailProviderWebhookUrlResponseDataToJSON(value.data),
  };
}

