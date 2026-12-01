import { exists, mapValues } from '../../runtime.ts';
import {
  CreateOrderRateRequestCustomsItems,
  CreateOrderRateRequestCustomsItemsFromJSON,
  CreateOrderRateRequestCustomsItemsFromJSONTyped,
  CreateOrderRateRequestCustomsItemsToJSON,
} from './CreateOrderRateRequestCustomsItems.ts';

export interface CreateOrderRateRequestCustoms {
  items: Array<CreateOrderRateRequestCustomsItems>;
  contentsType?: CreateOrderRateRequestCustomsContentsTypeEnum;
  contentsExplanation?: string;
  eelPfc?: CreateOrderRateRequestCustomsEelPfcEnum;
}

export enum CreateOrderRateRequestCustomsContentsTypeEnum {
  Merchandise = 'MERCHANDISE',
  Gift = 'GIFT',
  Documents = 'DOCUMENTS',
  Sample = 'SAMPLE',
  ReturnMerchandise = 'RETURN_MERCHANDISE',
  HumanitarianDonation = 'HUMANITARIAN_DONATION',
  Other = 'OTHER'
}/**
*/
export enum CreateOrderRateRequestCustomsEelPfcEnum {
  _37A = 'NOEEI_30_37_a',
  _37H = 'NOEEI_30_37_h',
  _37F = 'NOEEI_30_37_f',
  _36 = 'NOEEI_30_36'
}

export function CreateOrderRateRequestCustomsFromJSON(json: any): CreateOrderRateRequestCustoms {
  return CreateOrderRateRequestCustomsFromJSONTyped(json, false);
}

export function CreateOrderRateRequestCustomsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderRateRequestCustoms {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': ((json['items'] as Array<any>).map(CreateOrderRateRequestCustomsItemsFromJSON)),
    'contentsType': !exists(json, 'contentsType') ? undefined : json['contentsType'],
    'contentsExplanation': !exists(json, 'contentsExplanation') ? undefined : json['contentsExplanation'],
    'eelPfc': !exists(json, 'eelPfc') ? undefined : json['eelPfc'],
  };
}

export function CreateOrderRateRequestCustomsToJSON(value?: CreateOrderRateRequestCustoms | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': ((value.items as Array<any>).map(CreateOrderRateRequestCustomsItemsToJSON)),
    'contentsType': value.contentsType,
    'contentsExplanation': value.contentsExplanation,
    'eelPfc': value.eelPfc,
  };
}

