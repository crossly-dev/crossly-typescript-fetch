import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketGradingOrderResponseOrderTrackingSendIn,
  GetVaultMarketGradingOrderResponseOrderTrackingSendInFromJSON,
  GetVaultMarketGradingOrderResponseOrderTrackingSendInFromJSONTyped,
  GetVaultMarketGradingOrderResponseOrderTrackingSendInToJSON,
} from './GetVaultMarketGradingOrderResponseOrderTrackingSendIn.ts';

export interface GetVaultMarketGradingOrderResponseOrderTracking {
  sendIn?: GetVaultMarketGradingOrderResponseOrderTrackingSendIn | null;
  graderOrderNumber?: string | null;
  toGrader?: string | null;
  backToVault?: string | null;
}

export function GetVaultMarketGradingOrderResponseOrderTrackingFromJSON(json: any): GetVaultMarketGradingOrderResponseOrderTracking {
  return GetVaultMarketGradingOrderResponseOrderTrackingFromJSONTyped(json, false);
}

export function GetVaultMarketGradingOrderResponseOrderTrackingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketGradingOrderResponseOrderTracking {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sendIn': !exists(json, 'sendIn') ? undefined : GetVaultMarketGradingOrderResponseOrderTrackingSendInFromJSON(json['sendIn']),
    'graderOrderNumber': !exists(json, 'graderOrderNumber') ? undefined : json['graderOrderNumber'],
    'toGrader': !exists(json, 'toGrader') ? undefined : json['toGrader'],
    'backToVault': !exists(json, 'backToVault') ? undefined : json['backToVault'],
  };
}

export function GetVaultMarketGradingOrderResponseOrderTrackingToJSON(value?: GetVaultMarketGradingOrderResponseOrderTracking | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sendIn': GetVaultMarketGradingOrderResponseOrderTrackingSendInToJSON(value.sendIn),
    'graderOrderNumber': value.graderOrderNumber,
    'toGrader': value.toGrader,
    'backToVault': value.backToVault,
  };
}

