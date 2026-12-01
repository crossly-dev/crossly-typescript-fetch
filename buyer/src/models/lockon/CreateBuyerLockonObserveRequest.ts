import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerLockonObserveRequestAttributes,
  CreateBuyerLockonObserveRequestAttributesFromJSON,
  CreateBuyerLockonObserveRequestAttributesFromJSONTyped,
  CreateBuyerLockonObserveRequestAttributesToJSON,
} from './CreateBuyerLockonObserveRequestAttributes.ts';
import {
  NsValue,
  NsValueFromJSON,
  NsValueFromJSONTyped,
  NsValueToJSON,
} from '../common/NsValue.ts';

export interface CreateBuyerLockonObserveRequest {
  barcode?: NsValue;
  /**
   * Raw text the device OCR'd this frame. A style code in here is identity.
   */
  ocrText?: string;
  attributes?: CreateBuyerLockonObserveRequestAttributes;
  /**
   * A frame, sent only when the cheap evidence has not settled it.
   */
  imageBase64?: string;
  pagePriceCents?: any | null;
  currency?: string;
}

export function CreateBuyerLockonObserveRequestFromJSON(json: any): CreateBuyerLockonObserveRequest {
  return CreateBuyerLockonObserveRequestFromJSONTyped(json, false);
}

export function CreateBuyerLockonObserveRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerLockonObserveRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'barcode': !exists(json, 'barcode') ? undefined : NsValueFromJSON(json['barcode']),
    'ocrText': !exists(json, 'ocrText') ? undefined : json['ocrText'],
    'attributes': !exists(json, 'attributes') ? undefined : CreateBuyerLockonObserveRequestAttributesFromJSON(json['attributes']),
    'imageBase64': !exists(json, 'imageBase64') ? undefined : json['imageBase64'],
    'pagePriceCents': !exists(json, 'pagePriceCents') ? undefined : json['pagePriceCents'],
    'currency': !exists(json, 'currency') ? undefined : json['currency'],
  };
}

export function CreateBuyerLockonObserveRequestToJSON(value?: CreateBuyerLockonObserveRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'barcode': NsValueToJSON(value.barcode),
    'ocrText': value.ocrText,
    'attributes': CreateBuyerLockonObserveRequestAttributesToJSON(value.attributes),
    'imageBase64': value.imageBase64,
    'pagePriceCents': value.pagePriceCents,
    'currency': value.currency,
  };
}

