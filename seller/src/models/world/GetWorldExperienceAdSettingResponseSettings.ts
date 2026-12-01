import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAdSettingResponseSettings {
  experienceId: string;
  enabled: boolean;
  /**
   * The creator's share of Crossly's ad revenue in force now (economy term adSurfaceShareBps).
   */
  shareBps: number;
  updatedAt?: string | null;
}

export function GetWorldExperienceAdSettingResponseSettingsFromJSON(json: any): GetWorldExperienceAdSettingResponseSettings {
  return GetWorldExperienceAdSettingResponseSettingsFromJSONTyped(json, false);
}

export function GetWorldExperienceAdSettingResponseSettingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAdSettingResponseSettings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'experienceId': json['experienceId'],
    'enabled': json['enabled'],
    'shareBps': json['shareBps'],
    'updatedAt': !exists(json, 'updatedAt') ? undefined : json['updatedAt'],
  };
}

export function GetWorldExperienceAdSettingResponseSettingsToJSON(value?: GetWorldExperienceAdSettingResponseSettings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'experienceId': value.experienceId,
    'enabled': value.enabled,
    'shareBps': value.shareBps,
    'updatedAt': value.updatedAt,
  };
}

