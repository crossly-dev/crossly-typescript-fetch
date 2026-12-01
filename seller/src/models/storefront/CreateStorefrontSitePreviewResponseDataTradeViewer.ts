import { exists, mapValues } from '../../runtime.ts';
export interface CreateStorefrontSitePreviewResponseDataTradeViewer {
  signedIn: boolean;
  /**
   * Approved by this seller: account terms, an active group, or a catalog grant (their own or their company's).
   */
  approved: boolean;
  /**
   * Has a pending access request with this seller.
   */
  pending: boolean;
}

export function CreateStorefrontSitePreviewResponseDataTradeViewerFromJSON(json: any): CreateStorefrontSitePreviewResponseDataTradeViewer {
  return CreateStorefrontSitePreviewResponseDataTradeViewerFromJSONTyped(json, false);
}

export function CreateStorefrontSitePreviewResponseDataTradeViewerFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontSitePreviewResponseDataTradeViewer {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'signedIn': json['signedIn'],
    'approved': json['approved'],
    'pending': json['pending'],
  };
}

export function CreateStorefrontSitePreviewResponseDataTradeViewerToJSON(value?: CreateStorefrontSitePreviewResponseDataTradeViewer | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'signedIn': value.signedIn,
    'approved': value.approved,
    'pending': value.pending,
  };
}

