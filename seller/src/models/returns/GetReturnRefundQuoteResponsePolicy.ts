import { exists, mapValues } from '../../runtime.ts';
/**
 * What the store's return policy would set the fee to, for the "use the policy fee" control.
 */
export interface GetReturnRefundQuoteResponsePolicy {
  /**
   * The store return policy's restocking percentage (0 when it has none).
   */
  percent: number;
  /**
   * That percentage of the item price, cents.
   */
  cents: number;
}

export function GetReturnRefundQuoteResponsePolicyFromJSON(json: any): GetReturnRefundQuoteResponsePolicy {
  return GetReturnRefundQuoteResponsePolicyFromJSONTyped(json, false);
}

export function GetReturnRefundQuoteResponsePolicyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetReturnRefundQuoteResponsePolicy {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'percent': json['percent'],
    'cents': json['cents'],
  };
}

export function GetReturnRefundQuoteResponsePolicyToJSON(value?: GetReturnRefundQuoteResponsePolicy | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'percent': value.percent,
    'cents': value.cents,
  };
}

