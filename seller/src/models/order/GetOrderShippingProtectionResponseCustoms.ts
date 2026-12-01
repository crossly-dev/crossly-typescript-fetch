import { exists, mapValues } from '../../runtime.ts';
import {
  GetOrderShippingProtectionResponseCustomsItems,
  GetOrderShippingProtectionResponseCustomsItemsFromJSON,
  GetOrderShippingProtectionResponseCustomsItemsFromJSONTyped,
  GetOrderShippingProtectionResponseCustomsItemsToJSON,
} from './GetOrderShippingProtectionResponseCustomsItems.ts';

/**
 * The order's lines as customs items, when the label crosses a border; else null.
 */
export interface GetOrderShippingProtectionResponseCustoms {
  contentsType: GetOrderShippingProtectionResponseCustomsContentsTypeEnum;
  items: Array<GetOrderShippingProtectionResponseCustomsItems>;
}

export enum GetOrderShippingProtectionResponseCustomsContentsTypeEnum {
  Merchandise = 'MERCHANDISE',
  Gift = 'GIFT',
  Documents = 'DOCUMENTS',
  Sample = 'SAMPLE',
  ReturnMerchandise = 'RETURN_MERCHANDISE',
  HumanitarianDonation = 'HUMANITARIAN_DONATION',
  Other = 'OTHER'
}

export function GetOrderShippingProtectionResponseCustomsFromJSON(json: any): GetOrderShippingProtectionResponseCustoms {
  return GetOrderShippingProtectionResponseCustomsFromJSONTyped(json, false);
}

export function GetOrderShippingProtectionResponseCustomsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderShippingProtectionResponseCustoms {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'contentsType': json['contentsType'],
    'items': ((json['items'] as Array<any>).map(GetOrderShippingProtectionResponseCustomsItemsFromJSON)),
  };
}

export function GetOrderShippingProtectionResponseCustomsToJSON(value?: GetOrderShippingProtectionResponseCustoms | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'contentsType': value.contentsType,
    'items': ((value.items as Array<any>).map(GetOrderShippingProtectionResponseCustomsItemsToJSON)),
  };
}

