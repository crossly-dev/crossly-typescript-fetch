import { exists, mapValues } from '../../runtime.ts';
import {
  GetWholesaleProfileResponseDataBuyerRequirementsQuestions,
  GetWholesaleProfileResponseDataBuyerRequirementsQuestionsFromJSON,
  GetWholesaleProfileResponseDataBuyerRequirementsQuestionsFromJSONTyped,
  GetWholesaleProfileResponseDataBuyerRequirementsQuestionsToJSON,
} from './GetWholesaleProfileResponseDataBuyerRequirementsQuestions.ts';

export interface GetWholesaleProfileResponseDataBuyerRequirements {
  requireResaleCert: boolean;
  certStates?: Array<string> | null;
  requireTaxId: boolean;
  questions: Array<GetWholesaleProfileResponseDataBuyerRequirementsQuestions>;
}

export function GetWholesaleProfileResponseDataBuyerRequirementsFromJSON(json: any): GetWholesaleProfileResponseDataBuyerRequirements {
  return GetWholesaleProfileResponseDataBuyerRequirementsFromJSONTyped(json, false);
}

export function GetWholesaleProfileResponseDataBuyerRequirementsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleProfileResponseDataBuyerRequirements {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'requireResaleCert': json['requireResaleCert'],
    'certStates': !exists(json, 'certStates') ? undefined : json['certStates'],
    'requireTaxId': json['requireTaxId'],
    'questions': ((json['questions'] as Array<any>).map(GetWholesaleProfileResponseDataBuyerRequirementsQuestionsFromJSON)),
  };
}

export function GetWholesaleProfileResponseDataBuyerRequirementsToJSON(value?: GetWholesaleProfileResponseDataBuyerRequirements | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'requireResaleCert': value.requireResaleCert,
    'certStates': value.certStates,
    'requireTaxId': value.requireTaxId,
    'questions': ((value.questions as Array<any>).map(GetWholesaleProfileResponseDataBuyerRequirementsQuestionsToJSON)),
  };
}

