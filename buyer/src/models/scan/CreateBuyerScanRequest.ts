import { exists, mapValues } from '../../runtime.ts';
import {
  NsValue,
  NsValueFromJSON,
  NsValueFromJSONTyped,
  NsValueToJSON,
} from '../common/NsValue.ts';

export interface CreateBuyerScanRequest {
  identifier?: NsValue;
  /**
   * A photo. Establishes resemblance only — see the file header.
   */
  imageBase64?: string;
  mimeType?: string;
  /**
   * What the buyer is looking at, so "cheaper" means cheaper than that.
   */
  pagePriceCents?: any | null;
  currency?: string;
  /**
   * Live Shop trip this scan belongs to. Omit for a one-off lookup.
   */
  sessionId?: string;
}

export function CreateBuyerScanRequestFromJSON(json: any): CreateBuyerScanRequest {
  return CreateBuyerScanRequestFromJSONTyped(json, false);
}

export function CreateBuyerScanRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerScanRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'identifier': !exists(json, 'identifier') ? undefined : NsValueFromJSON(json['identifier']),
    'imageBase64': !exists(json, 'imageBase64') ? undefined : json['imageBase64'],
    'mimeType': !exists(json, 'mimeType') ? undefined : json['mimeType'],
    'pagePriceCents': !exists(json, 'pagePriceCents') ? undefined : json['pagePriceCents'],
    'currency': !exists(json, 'currency') ? undefined : json['currency'],
    'sessionId': !exists(json, 'sessionId') ? undefined : json['sessionId'],
  };
}

export function CreateBuyerScanRequestToJSON(value?: CreateBuyerScanRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'identifier': NsValueToJSON(value.identifier),
    'imageBase64': value.imageBase64,
    'mimeType': value.mimeType,
    'pagePriceCents': value.pagePriceCents,
    'currency': value.currency,
    'sessionId': value.sessionId,
  };
}

