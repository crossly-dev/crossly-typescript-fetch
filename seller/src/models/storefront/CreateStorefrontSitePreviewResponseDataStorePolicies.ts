import { exists, mapValues } from '../../runtime.ts';
export interface CreateStorefrontSitePreviewResponseDataStorePolicies {
  shipping?: string | null;
  returns?: string | null;
  payment?: string | null;
}

export function CreateStorefrontSitePreviewResponseDataStorePoliciesFromJSON(json: any): CreateStorefrontSitePreviewResponseDataStorePolicies {
  return CreateStorefrontSitePreviewResponseDataStorePoliciesFromJSONTyped(json, false);
}

export function CreateStorefrontSitePreviewResponseDataStorePoliciesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontSitePreviewResponseDataStorePolicies {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shipping': !exists(json, 'shipping') ? undefined : json['shipping'],
    'returns': !exists(json, 'returns') ? undefined : json['returns'],
    'payment': !exists(json, 'payment') ? undefined : json['payment'],
  };
}

export function CreateStorefrontSitePreviewResponseDataStorePoliciesToJSON(value?: CreateStorefrontSitePreviewResponseDataStorePolicies | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shipping': value.shipping,
    'returns': value.returns,
    'payment': value.payment,
  };
}

