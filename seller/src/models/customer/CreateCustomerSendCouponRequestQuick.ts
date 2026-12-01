import { exists, mapValues } from '../../runtime.ts';
export interface CreateCustomerSendCouponRequestQuick {
  pct: number;
  expiresDays?: number;
}

export function CreateCustomerSendCouponRequestQuickFromJSON(json: any): CreateCustomerSendCouponRequestQuick {
  return CreateCustomerSendCouponRequestQuickFromJSONTyped(json, false);
}

export function CreateCustomerSendCouponRequestQuickFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCustomerSendCouponRequestQuick {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pct': json['pct'],
    'expiresDays': !exists(json, 'expiresDays') ? undefined : json['expiresDays'],
  };
}

export function CreateCustomerSendCouponRequestQuickToJSON(value?: CreateCustomerSendCouponRequestQuick | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pct': value.pct,
    'expiresDays': value.expiresDays,
  };
}

