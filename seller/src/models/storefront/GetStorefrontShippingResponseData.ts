import { exists, mapValues } from '../../runtime.ts';
import {
  GetStorefrontShippingResponseDataShipFrom,
  GetStorefrontShippingResponseDataShipFromFromJSON,
  GetStorefrontShippingResponseDataShipFromFromJSONTyped,
  GetStorefrontShippingResponseDataShipFromToJSON,
} from './GetStorefrontShippingResponseDataShipFrom.ts';
import {
  SummaryIncomplete,
  SummaryIncompleteFromJSON,
  SummaryIncompleteFromJSONTyped,
  SummaryIncompleteToJSON,
} from '../common/SummaryIncomplete.ts';

export interface GetStorefrontShippingResponseData {
  /**
   * The shipping policy buyers get on a listing with no explicit preset — the
   * seller's resolved default (services/policies/resolve.ts) — or null when
   * there is none (Crossly's $5/item default applies).
   */
  shippingPolicy?: { [key: string]: any; } | null;
  shippingPolicySummary: SummaryIncomplete;
  shipFrom?: GetStorefrontShippingResponseDataShipFrom | null;
}

export function GetStorefrontShippingResponseDataFromJSON(json: any): GetStorefrontShippingResponseData {
  return GetStorefrontShippingResponseDataFromJSONTyped(json, false);
}

export function GetStorefrontShippingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontShippingResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shippingPolicy': !exists(json, 'shippingPolicy') ? undefined : json['shippingPolicy'],
    'shippingPolicySummary': SummaryIncompleteFromJSON(json['shippingPolicySummary']),
    'shipFrom': !exists(json, 'shipFrom') ? undefined : GetStorefrontShippingResponseDataShipFromFromJSON(json['shipFrom']),
  };
}

export function GetStorefrontShippingResponseDataToJSON(value?: GetStorefrontShippingResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shippingPolicy': value.shippingPolicy,
    'shippingPolicySummary': SummaryIncompleteToJSON(value.shippingPolicySummary),
    'shipFrom': GetStorefrontShippingResponseDataShipFromToJSON(value.shipFrom),
  };
}

