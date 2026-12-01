import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldRatingQuestionnaireResponseDataMatureRulesRegions {
  region: string;
  blocked: boolean;
  minAge: number;
  basis: string;
}

export function GetWorldRatingQuestionnaireResponseDataMatureRulesRegionsFromJSON(json: any): GetWorldRatingQuestionnaireResponseDataMatureRulesRegions {
  return GetWorldRatingQuestionnaireResponseDataMatureRulesRegionsFromJSONTyped(json, false);
}

export function GetWorldRatingQuestionnaireResponseDataMatureRulesRegionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldRatingQuestionnaireResponseDataMatureRulesRegions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'region': json['region'],
    'blocked': json['blocked'],
    'minAge': json['minAge'],
    'basis': json['basis'],
  };
}

export function GetWorldRatingQuestionnaireResponseDataMatureRulesRegionsToJSON(value?: GetWorldRatingQuestionnaireResponseDataMatureRulesRegions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'region': value.region,
    'blocked': value.blocked,
    'minAge': value.minAge,
    'basis': value.basis,
  };
}

