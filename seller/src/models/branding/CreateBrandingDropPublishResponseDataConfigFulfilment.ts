import { exists, mapValues } from '../../runtime.ts';
export interface CreateBrandingDropPublishResponseDataConfigFulfilment {
  vaultHeld: boolean;
  localPickup: boolean;
  shipBy?: string | null;
  preorderWindow?: { [key: string]: any; } | null;
}

export function CreateBrandingDropPublishResponseDataConfigFulfilmentFromJSON(json: any): CreateBrandingDropPublishResponseDataConfigFulfilment {
  return CreateBrandingDropPublishResponseDataConfigFulfilmentFromJSONTyped(json, false);
}

export function CreateBrandingDropPublishResponseDataConfigFulfilmentFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropPublishResponseDataConfigFulfilment {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vaultHeld': json['vaultHeld'],
    'localPickup': json['localPickup'],
    'shipBy': !exists(json, 'shipBy') ? undefined : json['shipBy'],
    'preorderWindow': !exists(json, 'preorderWindow') ? undefined : json['preorderWindow'],
  };
}

export function CreateBrandingDropPublishResponseDataConfigFulfilmentToJSON(value?: CreateBrandingDropPublishResponseDataConfigFulfilment | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vaultHeld': value.vaultHeld,
    'localPickup': value.localPickup,
    'shipBy': value.shipBy,
    'preorderWindow': value.preorderWindow,
  };
}

