import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerRentalResponseDataShipping {
  outboundTracking?: string | null;
  returnTracking?: string | null;
  outboundLabelUrl?: string | null;
  returnLabelUrl?: string | null;
  shippedAt?: string | null;
  deliveredAt?: string | null;
  returnShippedAt?: string | null;
  returnedAt?: string | null;
}

export function GetBuyerRentalResponseDataShippingFromJSON(json: any): GetBuyerRentalResponseDataShipping {
  return GetBuyerRentalResponseDataShippingFromJSONTyped(json, false);
}

export function GetBuyerRentalResponseDataShippingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerRentalResponseDataShipping {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'outboundTracking': !exists(json, 'outboundTracking') ? undefined : json['outboundTracking'],
    'returnTracking': !exists(json, 'returnTracking') ? undefined : json['returnTracking'],
    'outboundLabelUrl': !exists(json, 'outboundLabelUrl') ? undefined : json['outboundLabelUrl'],
    'returnLabelUrl': !exists(json, 'returnLabelUrl') ? undefined : json['returnLabelUrl'],
    'shippedAt': !exists(json, 'shippedAt') ? undefined : json['shippedAt'],
    'deliveredAt': !exists(json, 'deliveredAt') ? undefined : json['deliveredAt'],
    'returnShippedAt': !exists(json, 'returnShippedAt') ? undefined : json['returnShippedAt'],
    'returnedAt': !exists(json, 'returnedAt') ? undefined : json['returnedAt'],
  };
}

export function GetBuyerRentalResponseDataShippingToJSON(value?: GetBuyerRentalResponseDataShipping | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'outboundTracking': value.outboundTracking,
    'returnTracking': value.returnTracking,
    'outboundLabelUrl': value.outboundLabelUrl,
    'returnLabelUrl': value.returnLabelUrl,
    'shippedAt': value.shippedAt,
    'deliveredAt': value.deliveredAt,
    'returnShippedAt': value.returnShippedAt,
    'returnedAt': value.returnedAt,
  };
}

