import { exists, mapValues } from '../../runtime.ts';
export interface UpdateGradingSettingRequest {
  defaultGrader?: string | null;
  defaultReturnMode?: UpdateGradingSettingRequestDefaultReturnModeEnum;
  defaultMissMode?: UpdateGradingSettingRequestDefaultMissModeEnum;
  defaultPrescreen?: boolean;
}

export enum UpdateGradingSettingRequestDefaultReturnModeEnum {
  Vault = 'vault',
  Return = 'return'
}/**
*/
export enum UpdateGradingSettingRequestDefaultMissModeEnum {
  Release = 'release',
  RollOver = 'roll_over'
}

export function UpdateGradingSettingRequestFromJSON(json: any): UpdateGradingSettingRequest {
  return UpdateGradingSettingRequestFromJSONTyped(json, false);
}

export function UpdateGradingSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateGradingSettingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'defaultGrader': !exists(json, 'defaultGrader') ? undefined : json['defaultGrader'],
    'defaultReturnMode': !exists(json, 'defaultReturnMode') ? undefined : json['defaultReturnMode'],
    'defaultMissMode': !exists(json, 'defaultMissMode') ? undefined : json['defaultMissMode'],
    'defaultPrescreen': !exists(json, 'defaultPrescreen') ? undefined : json['defaultPrescreen'],
  };
}

export function UpdateGradingSettingRequestToJSON(value?: UpdateGradingSettingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'defaultGrader': value.defaultGrader,
    'defaultReturnMode': value.defaultReturnMode,
    'defaultMissMode': value.defaultMissMode,
    'defaultPrescreen': value.defaultPrescreen,
  };
}

