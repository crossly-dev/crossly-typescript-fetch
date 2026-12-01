import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerWholesaleCartResponseDataGroupsCheckoutMethodsItem,
  GetBuyerWholesaleCartResponseDataGroupsCheckoutMethodsItemFromJSON,
  GetBuyerWholesaleCartResponseDataGroupsCheckoutMethodsItemFromJSONTyped,
  GetBuyerWholesaleCartResponseDataGroupsCheckoutMethodsItemToJSON,
} from './GetBuyerWholesaleCartResponseDataGroupsCheckoutMethodsItem.ts';

export interface GetBuyerWholesaleCartResponseDataGroupsCheckout {
  methods: Array<GetBuyerWholesaleCartResponseDataGroupsCheckoutMethodsItem>;
  /**
   * Deposit taken now on pre-order lines (bps of those lines), null = none.
   */
  depositBps?: number | null;
  depositCents: number;
  /**
   * The order weighs over the seller's pallet threshold: freight is quoted, not computed.
   */
  freight: { [key: string]: any; };
}

export function GetBuyerWholesaleCartResponseDataGroupsCheckoutFromJSON(json: any): GetBuyerWholesaleCartResponseDataGroupsCheckout {
  return GetBuyerWholesaleCartResponseDataGroupsCheckoutFromJSONTyped(json, false);
}

export function GetBuyerWholesaleCartResponseDataGroupsCheckoutFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleCartResponseDataGroupsCheckout {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'methods': ((json['methods'] as Array<any>).map(GetBuyerWholesaleCartResponseDataGroupsCheckoutMethodsItemFromJSON)),
    'depositBps': !exists(json, 'depositBps') ? undefined : json['depositBps'],
    'depositCents': json['depositCents'],
    'freight': json['freight'],
  };
}

export function GetBuyerWholesaleCartResponseDataGroupsCheckoutToJSON(value?: GetBuyerWholesaleCartResponseDataGroupsCheckout | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'methods': ((value.methods as Array<any>).map(GetBuyerWholesaleCartResponseDataGroupsCheckoutMethodsItemToJSON)),
    'depositBps': value.depositBps,
    'depositCents': value.depositCents,
    'freight': value.freight,
  };
}

