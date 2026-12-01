import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSponsoredAdBillingTopupLinkResponseData,
  CreateSponsoredAdBillingTopupLinkResponseDataFromJSON,
  CreateSponsoredAdBillingTopupLinkResponseDataFromJSONTyped,
  CreateSponsoredAdBillingTopupLinkResponseDataToJSON,
} from './CreateSponsoredAdBillingTopupLinkResponseData.ts';

export interface CreateSponsoredAdBillingTopupLinkResponse {
  data: CreateSponsoredAdBillingTopupLinkResponseData;
}

export function CreateSponsoredAdBillingTopupLinkResponseFromJSON(json: any): CreateSponsoredAdBillingTopupLinkResponse {
  return CreateSponsoredAdBillingTopupLinkResponseFromJSONTyped(json, false);
}

export function CreateSponsoredAdBillingTopupLinkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSponsoredAdBillingTopupLinkResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateSponsoredAdBillingTopupLinkResponseDataFromJSON(json['data']),
  };
}

export function CreateSponsoredAdBillingTopupLinkResponseToJSON(value?: CreateSponsoredAdBillingTopupLinkResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateSponsoredAdBillingTopupLinkResponseDataToJSON(value.data),
  };
}

