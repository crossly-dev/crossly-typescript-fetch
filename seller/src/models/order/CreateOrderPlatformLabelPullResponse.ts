import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderPlatformLabelPullResponse {
  url?: string;
  persisted?: boolean;
  expiresInSeconds?: number;
  provenance: CreateOrderPlatformLabelPullResponseProvenanceEnum;
  shippingLabelUrl?: string;
  trackingNumber?: string | null;
}

export enum CreateOrderPlatformLabelPullResponseProvenanceEnum {
  Verified = 'verified',
  Provisional = 'provisional'
}

export function CreateOrderPlatformLabelPullResponseFromJSON(json: any): CreateOrderPlatformLabelPullResponse {
  return CreateOrderPlatformLabelPullResponseFromJSONTyped(json, false);
}

export function CreateOrderPlatformLabelPullResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderPlatformLabelPullResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'url': !exists(json, 'url') ? undefined : json['url'],
    'persisted': !exists(json, 'persisted') ? undefined : json['persisted'],
    'expiresInSeconds': !exists(json, 'expiresInSeconds') ? undefined : json['expiresInSeconds'],
    'provenance': json['provenance'],
    'shippingLabelUrl': !exists(json, 'shippingLabelUrl') ? undefined : json['shippingLabelUrl'],
    'trackingNumber': !exists(json, 'trackingNumber') ? undefined : json['trackingNumber'],
  };
}

export function CreateOrderPlatformLabelPullResponseToJSON(value?: CreateOrderPlatformLabelPullResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'url': value.url,
    'persisted': value.persisted,
    'expiresInSeconds': value.expiresInSeconds,
    'provenance': value.provenance,
    'shippingLabelUrl': value.shippingLabelUrl,
    'trackingNumber': value.trackingNumber,
  };
}

