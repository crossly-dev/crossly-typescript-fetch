import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceExperimentResponseDataSampleSize {
  mde: number;
  perVariant?: number | null;
}

export function GetWorldExperienceExperimentResponseDataSampleSizeFromJSON(json: any): GetWorldExperienceExperimentResponseDataSampleSize {
  return GetWorldExperienceExperimentResponseDataSampleSizeFromJSONTyped(json, false);
}

export function GetWorldExperienceExperimentResponseDataSampleSizeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceExperimentResponseDataSampleSize {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mde': json['mde'],
    'perVariant': !exists(json, 'perVariant') ? undefined : json['perVariant'],
  };
}

export function GetWorldExperienceExperimentResponseDataSampleSizeToJSON(value?: GetWorldExperienceExperimentResponseDataSampleSize | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mde': value.mde,
    'perVariant': value.perVariant,
  };
}

