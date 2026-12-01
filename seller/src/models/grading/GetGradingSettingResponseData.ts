import { exists, mapValues } from '../../runtime.ts';
export interface GetGradingSettingResponseData {
  defaultGrader?: string | null;
  /**
   * Always 'vault': a graded card goes into the vault (p5-23 / p5-70). Kept in the shape for old clients.
   */
  defaultReturnMode: string;
  defaultMissMode: GetGradingSettingResponseDataDefaultMissModeEnum;
  defaultPrescreen: boolean;
}

export enum GetGradingSettingResponseDataDefaultMissModeEnum {
  Release = 'release',
  RollOver = 'roll_over'
}

export function GetGradingSettingResponseDataFromJSON(json: any): GetGradingSettingResponseData {
  return GetGradingSettingResponseDataFromJSONTyped(json, false);
}

export function GetGradingSettingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGradingSettingResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'defaultGrader': !exists(json, 'defaultGrader') ? undefined : json['defaultGrader'],
    'defaultReturnMode': json['defaultReturnMode'],
    'defaultMissMode': json['defaultMissMode'],
    'defaultPrescreen': json['defaultPrescreen'],
  };
}

export function GetGradingSettingResponseDataToJSON(value?: GetGradingSettingResponseData | null): any {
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

