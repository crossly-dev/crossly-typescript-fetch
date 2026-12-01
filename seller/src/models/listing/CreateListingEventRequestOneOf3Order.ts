import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingEventRequestOneOf3OrderBuyer,
  CreateListingEventRequestOneOf3OrderBuyerFromJSON,
  CreateListingEventRequestOneOf3OrderBuyerFromJSONTyped,
  CreateListingEventRequestOneOf3OrderBuyerToJSON,
} from './CreateListingEventRequestOneOf3OrderBuyer.ts';

export interface CreateListingEventRequestOneOf3Order {
  orderId: string;
  salePrice: number;
  lineId?: string;
  lineCount?: number;
  quantity?: number;
  shippingCharged?: number;
  platformFee?: number;
  currency?: string;
  soldAt?: string;
  buyer?: CreateListingEventRequestOneOf3OrderBuyer;
}

export function CreateListingEventRequestOneOf3OrderFromJSON(json: any): CreateListingEventRequestOneOf3Order {
  return CreateListingEventRequestOneOf3OrderFromJSONTyped(json, false);
}

export function CreateListingEventRequestOneOf3OrderFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingEventRequestOneOf3Order {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderId': json['orderId'],
    'salePrice': json['salePrice'],
    'lineId': !exists(json, 'lineId') ? undefined : json['lineId'],
    'lineCount': !exists(json, 'lineCount') ? undefined : json['lineCount'],
    'quantity': !exists(json, 'quantity') ? undefined : json['quantity'],
    'shippingCharged': !exists(json, 'shippingCharged') ? undefined : json['shippingCharged'],
    'platformFee': !exists(json, 'platformFee') ? undefined : json['platformFee'],
    'currency': !exists(json, 'currency') ? undefined : json['currency'],
    'soldAt': !exists(json, 'soldAt') ? undefined : json['soldAt'],
    'buyer': !exists(json, 'buyer') ? undefined : CreateListingEventRequestOneOf3OrderBuyerFromJSON(json['buyer']),
  };
}

export function CreateListingEventRequestOneOf3OrderToJSON(value?: CreateListingEventRequestOneOf3Order | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderId': value.orderId,
    'salePrice': value.salePrice,
    'lineId': value.lineId,
    'lineCount': value.lineCount,
    'quantity': value.quantity,
    'shippingCharged': value.shippingCharged,
    'platformFee': value.platformFee,
    'currency': value.currency,
    'soldAt': value.soldAt,
    'buyer': CreateListingEventRequestOneOf3OrderBuyerToJSON(value.buyer),
  };
}

