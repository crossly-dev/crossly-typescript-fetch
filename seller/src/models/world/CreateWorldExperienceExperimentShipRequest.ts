import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceExperimentShipRequest {
  variant: string;
}

export function CreateWorldExperienceExperimentShipRequestFromJSON(json: any): CreateWorldExperienceExperimentShipRequest {
  return CreateWorldExperienceExperimentShipRequestFromJSONTyped(json, false);
}

export function CreateWorldExperienceExperimentShipRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceExperimentShipRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'variant': json['variant'],
  };
}

export function CreateWorldExperienceExperimentShipRequestToJSON(value?: CreateWorldExperienceExperimentShipRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'variant': value.variant,
  };
}

