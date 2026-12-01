import { exists, mapValues } from '../../runtime.ts';
export interface CreateAnalyticExperimentRequestArms {
  label?: CreateAnalyticExperimentRequestArmsLabelEnum;
  platformListingId: string;
}

export enum CreateAnalyticExperimentRequestArmsLabelEnum {
  A = 'A',
  B = 'B',
  C = 'C',
  D = 'D'
}

export function CreateAnalyticExperimentRequestArmsFromJSON(json: any): CreateAnalyticExperimentRequestArms {
  return CreateAnalyticExperimentRequestArmsFromJSONTyped(json, false);
}

export function CreateAnalyticExperimentRequestArmsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAnalyticExperimentRequestArms {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': !exists(json, 'label') ? undefined : json['label'],
    'platformListingId': json['platformListingId'],
  };
}

export function CreateAnalyticExperimentRequestArmsToJSON(value?: CreateAnalyticExperimentRequestArms | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'platformListingId': value.platformListingId,
  };
}

