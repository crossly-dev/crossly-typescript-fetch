import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerWholesaleCartResponseDataViolations {
  code: GetBuyerWholesaleCartResponseDataViolationsCodeEnum;
  message: string;
  lineId?: string | null;
  sellerUserId?: string | null;
  /**
   * What would satisfy the rule: the quantity / amount the buyer needs.
   */
  required?: number | null;
  actual?: number | null;
}

export enum GetBuyerWholesaleCartResponseDataViolationsCodeEnum {
  OrderMin = 'trade_order_min',
  Moq = 'trade_moq',
  CasePack = 'trade_case_pack',
  MaxPerOrder = 'trade_max_per_order',
  VerifiedOnly = 'trade_verified_only',
  NotApproved = 'trade_not_approved',
  Backorder = 'trade_backorder'
}

export function GetBuyerWholesaleCartResponseDataViolationsFromJSON(json: any): GetBuyerWholesaleCartResponseDataViolations {
  return GetBuyerWholesaleCartResponseDataViolationsFromJSONTyped(json, false);
}

export function GetBuyerWholesaleCartResponseDataViolationsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleCartResponseDataViolations {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'code': json['code'],
    'message': json['message'],
    'lineId': !exists(json, 'lineId') ? undefined : json['lineId'],
    'sellerUserId': !exists(json, 'sellerUserId') ? undefined : json['sellerUserId'],
    'required': !exists(json, 'required') ? undefined : json['required'],
    'actual': !exists(json, 'actual') ? undefined : json['actual'],
  };
}

export function GetBuyerWholesaleCartResponseDataViolationsToJSON(value?: GetBuyerWholesaleCartResponseDataViolations | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'code': value.code,
    'message': value.message,
    'lineId': value.lineId,
    'sellerUserId': value.sellerUserId,
    'required': value.required,
    'actual': value.actual,
  };
}

