import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerSellerReportRequest {
  /**
   * What the seller did.
   */
  reason: CreateBuyerSellerReportRequestReasonEnum;
  /**
   * Anything that helps the review.
   */
  details?: string;
  /**
   * Your order from this seller, if any.
   */
  purchaseId?: string;
}

export enum CreateBuyerSellerReportRequestReasonEnum {
  Scam = 'scam',
  OffPlatform = 'off_platform',
  NotShipped = 'not_shipped',
  Counterfeit = 'counterfeit',
  Harassment = 'harassment',
  FeeAvoidance = 'fee_avoidance',
  Other = 'other'
}

export function CreateBuyerSellerReportRequestFromJSON(json: any): CreateBuyerSellerReportRequest {
  return CreateBuyerSellerReportRequestFromJSONTyped(json, false);
}

export function CreateBuyerSellerReportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerSellerReportRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reason': json['reason'],
    'details': !exists(json, 'details') ? undefined : json['details'],
    'purchaseId': !exists(json, 'purchaseId') ? undefined : json['purchaseId'],
  };
}

export function CreateBuyerSellerReportRequestToJSON(value?: CreateBuyerSellerReportRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reason': value.reason,
    'details': value.details,
    'purchaseId': value.purchaseId,
  };
}

