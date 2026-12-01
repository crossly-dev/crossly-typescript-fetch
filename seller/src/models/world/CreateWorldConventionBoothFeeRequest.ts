import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldConventionBoothFeeRequest {
  rail: CreateWorldConventionBoothFeeRequestRailEnum;
}

export enum CreateWorldConventionBoothFeeRequestRailEnum {
  Cash = 'cash',
  Cbx = 'cbx'
}

export function CreateWorldConventionBoothFeeRequestFromJSON(json: any): CreateWorldConventionBoothFeeRequest {
  return CreateWorldConventionBoothFeeRequestFromJSONTyped(json, false);
}

export function CreateWorldConventionBoothFeeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionBoothFeeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rail': json['rail'],
  };
}

export function CreateWorldConventionBoothFeeRequestToJSON(value?: CreateWorldConventionBoothFeeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rail': value.rail,
  };
}

