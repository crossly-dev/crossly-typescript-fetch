import { exists, mapValues } from '../../runtime.ts';
import {
  CreateMarketingSubscriberImportResponseData,
  CreateMarketingSubscriberImportResponseDataFromJSON,
  CreateMarketingSubscriberImportResponseDataFromJSONTyped,
  CreateMarketingSubscriberImportResponseDataToJSON,
} from './CreateMarketingSubscriberImportResponseData.ts';

export interface CreateMarketingSubscriberImportResponse {
  data: CreateMarketingSubscriberImportResponseData;
}

export function CreateMarketingSubscriberImportResponseFromJSON(json: any): CreateMarketingSubscriberImportResponse {
  return CreateMarketingSubscriberImportResponseFromJSONTyped(json, false);
}

export function CreateMarketingSubscriberImportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketingSubscriberImportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateMarketingSubscriberImportResponseDataFromJSON(json['data']),
  };
}

export function CreateMarketingSubscriberImportResponseToJSON(value?: CreateMarketingSubscriberImportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateMarketingSubscriberImportResponseDataToJSON(value.data),
  };
}

