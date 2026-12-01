import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderPullPlatformLabelResponse {
  url?: string;
  persisted?: boolean;
  expiresInSeconds?: number;
  provenance: CreateOrderPullPlatformLabelResponseProvenanceEnum;
  shippingLabelUrl?: string;
  trackingNumber?: string | null;
}

export enum CreateOrderPullPlatformLabelResponseProvenanceEnum {
  Verified = 'verified',
  Provisional = 'provisional'
}

export function CreateOrderPullPlatformLabelResponseFromJSON(json: any): CreateOrderPullPlatformLabelResponse {
  return CreateOrderPullPlatformLabelResponseFromJSONTyped(json, false);
}

export function CreateOrderPullPlatformLabelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderPullPlatformLabelResponse {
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

export function CreateOrderPullPlatformLabelResponseToJSON(value?: CreateOrderPullPlatformLabelResponse | null): any {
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

