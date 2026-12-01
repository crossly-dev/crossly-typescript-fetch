import { exists, mapValues } from '../../runtime.ts';
export interface CreateSponsoredAdBillingTopupLinkResponseData {
  topupId: string;
  clientSecret?: string | null;
  paymentIntentId?: string;
  url?: string;
  checkoutSessionId?: string;
}

export function CreateSponsoredAdBillingTopupLinkResponseDataFromJSON(json: any): CreateSponsoredAdBillingTopupLinkResponseData {
  return CreateSponsoredAdBillingTopupLinkResponseDataFromJSONTyped(json, false);
}

export function CreateSponsoredAdBillingTopupLinkResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSponsoredAdBillingTopupLinkResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'topupId': json['topupId'],
    'clientSecret': !exists(json, 'clientSecret') ? undefined : json['clientSecret'],
    'paymentIntentId': !exists(json, 'paymentIntentId') ? undefined : json['paymentIntentId'],
    'url': !exists(json, 'url') ? undefined : json['url'],
    'checkoutSessionId': !exists(json, 'checkoutSessionId') ? undefined : json['checkoutSessionId'],
  };
}

export function CreateSponsoredAdBillingTopupLinkResponseDataToJSON(value?: CreateSponsoredAdBillingTopupLinkResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'topupId': value.topupId,
    'clientSecret': value.clientSecret,
    'paymentIntentId': value.paymentIntentId,
    'url': value.url,
    'checkoutSessionId': value.checkoutSessionId,
  };
}

