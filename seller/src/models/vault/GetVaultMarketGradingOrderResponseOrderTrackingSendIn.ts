import { exists, mapValues } from '../../runtime.ts';
/**
 * The box that carries the order's inventory cards into the vault.
 */
export interface GetVaultMarketGradingOrderResponseOrderTrackingSendIn {
  shipmentId: string;
  labelUrl?: string | null;
  trackingCode?: string | null;
  carrier?: string | null;
  labelError?: string | null;
}

export function GetVaultMarketGradingOrderResponseOrderTrackingSendInFromJSON(json: any): GetVaultMarketGradingOrderResponseOrderTrackingSendIn {
  return GetVaultMarketGradingOrderResponseOrderTrackingSendInFromJSONTyped(json, false);
}

export function GetVaultMarketGradingOrderResponseOrderTrackingSendInFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketGradingOrderResponseOrderTrackingSendIn {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shipmentId': json['shipmentId'],
    'labelUrl': !exists(json, 'labelUrl') ? undefined : json['labelUrl'],
    'trackingCode': !exists(json, 'trackingCode') ? undefined : json['trackingCode'],
    'carrier': !exists(json, 'carrier') ? undefined : json['carrier'],
    'labelError': !exists(json, 'labelError') ? undefined : json['labelError'],
  };
}

export function GetVaultMarketGradingOrderResponseOrderTrackingSendInToJSON(value?: GetVaultMarketGradingOrderResponseOrderTrackingSendIn | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shipmentId': value.shipmentId,
    'labelUrl': value.labelUrl,
    'trackingCode': value.trackingCode,
    'carrier': value.carrier,
    'labelError': value.labelError,
  };
}

