import { exists, mapValues } from '../../runtime.ts';
export interface CreateSponsoredAdBillingTopupLinkRequest {
  amountCents: number;
  /**
   * Where Checkout returns to (a crossly.net URL or the app scheme); default Ads › Billing.
   */
  returnUrl?: string;
}

export function CreateSponsoredAdBillingTopupLinkRequestFromJSON(json: any): CreateSponsoredAdBillingTopupLinkRequest {
  return CreateSponsoredAdBillingTopupLinkRequestFromJSONTyped(json, false);
}

export function CreateSponsoredAdBillingTopupLinkRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSponsoredAdBillingTopupLinkRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'amountCents': json['amountCents'],
    'returnUrl': !exists(json, 'returnUrl') ? undefined : json['returnUrl'],
  };
}

export function CreateSponsoredAdBillingTopupLinkRequestToJSON(value?: CreateSponsoredAdBillingTopupLinkRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'amountCents': value.amountCents,
    'returnUrl': value.returnUrl,
  };
}

