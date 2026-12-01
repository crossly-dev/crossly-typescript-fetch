import { exists, mapValues } from '../../runtime.ts';
export interface GetRentalPolicyResponseDataPayment {
  /**
   * The preset id, or null when nothing is set (the built-in default).
   */
  presetId?: string | null;
  presetName?: string | null;
  /**
   * Where in the cascade it came from (listing, store, seller default, …).
   */
  level: GetRentalPolicyResponseDataPaymentLevelEnum;
  /**
   * One line a renter reads ("30 days · seller pays").
   */
  summary?: string | null;
  /**
   * The seller's editor for this policy (Settings › Policies), or the list to create one when none is set.
   */
  editPath: string;
  acceptedMethods: Array<string>;
  /**
   * A deposit the payment policy requires, as basis points of the item's price; null = none.
   */
  depositRequiredBps?: number | null;
}

export enum GetRentalPolicyResponseDataPaymentLevelEnum {
  Default = 'default',
  Override = 'override',
  Legacy = 'legacy',
  Listing = 'listing',
  Store = 'store',
  SellerDefault = 'seller_default'
}

export function GetRentalPolicyResponseDataPaymentFromJSON(json: any): GetRentalPolicyResponseDataPayment {
  return GetRentalPolicyResponseDataPaymentFromJSONTyped(json, false);
}

export function GetRentalPolicyResponseDataPaymentFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalPolicyResponseDataPayment {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'presetId': !exists(json, 'presetId') ? undefined : json['presetId'],
    'presetName': !exists(json, 'presetName') ? undefined : json['presetName'],
    'level': json['level'],
    'summary': !exists(json, 'summary') ? undefined : json['summary'],
    'editPath': json['editPath'],
    'acceptedMethods': json['acceptedMethods'],
    'depositRequiredBps': !exists(json, 'depositRequiredBps') ? undefined : json['depositRequiredBps'],
  };
}

export function GetRentalPolicyResponseDataPaymentToJSON(value?: GetRentalPolicyResponseDataPayment | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'presetId': value.presetId,
    'presetName': value.presetName,
    'level': value.level,
    'summary': value.summary,
    'editPath': value.editPath,
    'acceptedMethods': value.acceptedMethods,
    'depositRequiredBps': value.depositRequiredBps,
  };
}

