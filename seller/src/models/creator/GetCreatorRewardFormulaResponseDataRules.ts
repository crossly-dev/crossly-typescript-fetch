import { exists, mapValues } from '../../runtime.ts';
export interface GetCreatorRewardFormulaResponseDataRules {
  sessionCapMinutes: number;
  playerPerExperienceCapMinutes: number;
  minAccountAgeDays: number;
  minCountedPlayers: number;
  minCountedMinutes: number;
  notCounted: Array<string>;
  timing: string;
  funding: string;
}

export function GetCreatorRewardFormulaResponseDataRulesFromJSON(json: any): GetCreatorRewardFormulaResponseDataRules {
  return GetCreatorRewardFormulaResponseDataRulesFromJSONTyped(json, false);
}

export function GetCreatorRewardFormulaResponseDataRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorRewardFormulaResponseDataRules {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sessionCapMinutes': json['sessionCapMinutes'],
    'playerPerExperienceCapMinutes': json['playerPerExperienceCapMinutes'],
    'minAccountAgeDays': json['minAccountAgeDays'],
    'minCountedPlayers': json['minCountedPlayers'],
    'minCountedMinutes': json['minCountedMinutes'],
    'notCounted': json['notCounted'],
    'timing': json['timing'],
    'funding': json['funding'],
  };
}

export function GetCreatorRewardFormulaResponseDataRulesToJSON(value?: GetCreatorRewardFormulaResponseDataRules | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sessionCapMinutes': value.sessionCapMinutes,
    'playerPerExperienceCapMinutes': value.playerPerExperienceCapMinutes,
    'minAccountAgeDays': value.minAccountAgeDays,
    'minCountedPlayers': value.minCountedPlayers,
    'minCountedMinutes': value.minCountedMinutes,
    'notCounted': value.notCounted,
    'timing': value.timing,
    'funding': value.funding,
  };
}

