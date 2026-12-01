import { exists, mapValues } from '../../runtime.ts';
export interface CreateStorefrontSitePreviewResponseDataTradeGate {
  /**
   * Draw the site's own pages (false = the apply page).
   */
  showSite: boolean;
  /**
   * Prices may be drawn (each catalog's own price visibility still applies).
   */
  showPrices: boolean;
  /**
   * Why the apply page shows, for its copy.
   */
  reason: CreateStorefrontSitePreviewResponseDataTradeGateReasonEnum;
}

export enum CreateStorefrontSitePreviewResponseDataTradeGateReasonEnum {
  Pending = 'pending',
  Ok = 'ok',
  Apply = 'apply',
  SignIn = 'sign_in'
}

export function CreateStorefrontSitePreviewResponseDataTradeGateFromJSON(json: any): CreateStorefrontSitePreviewResponseDataTradeGate {
  return CreateStorefrontSitePreviewResponseDataTradeGateFromJSONTyped(json, false);
}

export function CreateStorefrontSitePreviewResponseDataTradeGateFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontSitePreviewResponseDataTradeGate {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'showSite': json['showSite'],
    'showPrices': json['showPrices'],
    'reason': json['reason'],
  };
}

export function CreateStorefrontSitePreviewResponseDataTradeGateToJSON(value?: CreateStorefrontSitePreviewResponseDataTradeGate | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'showSite': value.showSite,
    'showPrices': value.showPrices,
    'reason': value.reason,
  };
}

