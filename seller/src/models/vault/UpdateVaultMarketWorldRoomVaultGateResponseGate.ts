import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateVaultMarketWorldRoomVaultGateResponseGateScope,
  UpdateVaultMarketWorldRoomVaultGateResponseGateScopeFromJSON,
  UpdateVaultMarketWorldRoomVaultGateResponseGateScopeFromJSONTyped,
  UpdateVaultMarketWorldRoomVaultGateResponseGateScopeToJSON,
} from './UpdateVaultMarketWorldRoomVaultGateResponseGateScope.ts';

export interface UpdateVaultMarketWorldRoomVaultGateResponseGate {
  minValueCents?: number | null;
  minUnits?: number | null;
  /**
   * 'any': either threshold opens the door (like the lounge); 'all': both are needed. Only matters when both are set.
   */
  mode: UpdateVaultMarketWorldRoomVaultGateResponseGateModeEnum;
  scope?: UpdateVaultMarketWorldRoomVaultGateResponseGateScope | null;
}

export enum UpdateVaultMarketWorldRoomVaultGateResponseGateModeEnum {
  All = 'all',
  Any = 'any'
}

export function UpdateVaultMarketWorldRoomVaultGateResponseGateFromJSON(json: any): UpdateVaultMarketWorldRoomVaultGateResponseGate {
  return UpdateVaultMarketWorldRoomVaultGateResponseGateFromJSONTyped(json, false);
}

export function UpdateVaultMarketWorldRoomVaultGateResponseGateFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketWorldRoomVaultGateResponseGate {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'minValueCents': !exists(json, 'minValueCents') ? undefined : json['minValueCents'],
    'minUnits': !exists(json, 'minUnits') ? undefined : json['minUnits'],
    'mode': json['mode'],
    'scope': !exists(json, 'scope') ? undefined : UpdateVaultMarketWorldRoomVaultGateResponseGateScopeFromJSON(json['scope']),
  };
}

export function UpdateVaultMarketWorldRoomVaultGateResponseGateToJSON(value?: UpdateVaultMarketWorldRoomVaultGateResponseGate | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'minValueCents': value.minValueCents,
    'minUnits': value.minUnits,
    'mode': value.mode,
    'scope': UpdateVaultMarketWorldRoomVaultGateResponseGateScopeToJSON(value.scope),
  };
}

