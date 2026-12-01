import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateVaultMarketWorldRoomVaultGateResponseGateScope,
  UpdateVaultMarketWorldRoomVaultGateResponseGateScopeFromJSON,
  UpdateVaultMarketWorldRoomVaultGateResponseGateScopeFromJSONTyped,
  UpdateVaultMarketWorldRoomVaultGateResponseGateScopeToJSON,
} from './UpdateVaultMarketWorldRoomVaultGateResponseGateScope.ts';

export interface GetVaultMarketWorldPlaceVaultGateResponseOneOf1Gate {
  kind: GetVaultMarketWorldPlaceVaultGateResponseOneOf1GateKindEnum;
  requirement: string;
  scopeText?: string | null;
  minValueCents?: number | null;
  minUnits?: number | null;
  /**
   * 'any': either threshold opens the door (like the lounge); 'all': both are needed. Only matters when both are set.
   */
  mode: GetVaultMarketWorldPlaceVaultGateResponseOneOf1GateModeEnum;
  scope?: UpdateVaultMarketWorldRoomVaultGateResponseGateScope | null;
}

export enum GetVaultMarketWorldPlaceVaultGateResponseOneOf1GateKindEnum {
  Room = 'room',
  Space = 'space'
}/**
*/
export enum GetVaultMarketWorldPlaceVaultGateResponseOneOf1GateModeEnum {
  All = 'all',
  Any = 'any'
}

export function GetVaultMarketWorldPlaceVaultGateResponseOneOf1GateFromJSON(json: any): GetVaultMarketWorldPlaceVaultGateResponseOneOf1Gate {
  return GetVaultMarketWorldPlaceVaultGateResponseOneOf1GateFromJSONTyped(json, false);
}

export function GetVaultMarketWorldPlaceVaultGateResponseOneOf1GateFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWorldPlaceVaultGateResponseOneOf1Gate {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'requirement': json['requirement'],
    'scopeText': !exists(json, 'scopeText') ? undefined : json['scopeText'],
    'minValueCents': !exists(json, 'minValueCents') ? undefined : json['minValueCents'],
    'minUnits': !exists(json, 'minUnits') ? undefined : json['minUnits'],
    'mode': json['mode'],
    'scope': !exists(json, 'scope') ? undefined : UpdateVaultMarketWorldRoomVaultGateResponseGateScopeFromJSON(json['scope']),
  };
}

export function GetVaultMarketWorldPlaceVaultGateResponseOneOf1GateToJSON(value?: GetVaultMarketWorldPlaceVaultGateResponseOneOf1Gate | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'requirement': value.requirement,
    'scopeText': value.scopeText,
    'minValueCents': value.minValueCents,
    'minUnits': value.minUnits,
    'mode': value.mode,
    'scope': UpdateVaultMarketWorldRoomVaultGateResponseGateScopeToJSON(value.scope),
  };
}

