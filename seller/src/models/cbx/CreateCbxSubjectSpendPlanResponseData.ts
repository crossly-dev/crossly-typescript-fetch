import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxSubjectSpendPlanResponseDataLegs,
  CreateCbxSubjectSpendPlanResponseDataLegsFromJSON,
  CreateCbxSubjectSpendPlanResponseDataLegsFromJSONTyped,
  CreateCbxSubjectSpendPlanResponseDataLegsToJSON,
} from './CreateCbxSubjectSpendPlanResponseDataLegs.ts';

export interface CreateCbxSubjectSpendPlanResponseData {
  legs: Array<CreateCbxSubjectSpendPlanResponseDataLegs>;
  shortfallBaseUnits: string;
  fullyFunded: boolean;
}

export function CreateCbxSubjectSpendPlanResponseDataFromJSON(json: any): CreateCbxSubjectSpendPlanResponseData {
  return CreateCbxSubjectSpendPlanResponseDataFromJSONTyped(json, false);
}

export function CreateCbxSubjectSpendPlanResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSubjectSpendPlanResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'legs': ((json['legs'] as Array<any>).map(CreateCbxSubjectSpendPlanResponseDataLegsFromJSON)),
    'shortfallBaseUnits': json['shortfallBaseUnits'],
    'fullyFunded': json['fullyFunded'],
  };
}

export function CreateCbxSubjectSpendPlanResponseDataToJSON(value?: CreateCbxSubjectSpendPlanResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'legs': ((value.legs as Array<any>).map(CreateCbxSubjectSpendPlanResponseDataLegsToJSON)),
    'shortfallBaseUnits': value.shortfallBaseUnits,
    'fullyFunded': value.fullyFunded,
  };
}

