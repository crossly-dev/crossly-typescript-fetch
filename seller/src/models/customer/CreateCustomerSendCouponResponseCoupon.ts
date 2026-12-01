import { exists, mapValues } from '../../runtime.ts';
export interface CreateCustomerSendCouponResponseCoupon {
  codeId: string;
  code: string;
  /**
   * Percent off (1-90) for a percent code; null for other kinds.
   */
  percentOff?: number | null;
  /**
   * Amount off in cents for a fixed code; null for other kinds.
   */
  amountOffCents?: number | null;
  expiresAt?: string | null;
}

export function CreateCustomerSendCouponResponseCouponFromJSON(json: any): CreateCustomerSendCouponResponseCoupon {
  return CreateCustomerSendCouponResponseCouponFromJSONTyped(json, false);
}

export function CreateCustomerSendCouponResponseCouponFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCustomerSendCouponResponseCoupon {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'codeId': json['codeId'],
    'code': json['code'],
    'percentOff': !exists(json, 'percentOff') ? undefined : json['percentOff'],
    'amountOffCents': !exists(json, 'amountOffCents') ? undefined : json['amountOffCents'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
  };
}

export function CreateCustomerSendCouponResponseCouponToJSON(value?: CreateCustomerSendCouponResponseCoupon | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'codeId': value.codeId,
    'code': value.code,
    'percentOff': value.percentOff,
    'amountOffCents': value.amountOffCents,
    'expiresAt': value.expiresAt,
  };
}

