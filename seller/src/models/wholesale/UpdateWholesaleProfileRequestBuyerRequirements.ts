import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWholesaleProfileRequestBuyerRequirementsQuestions,
  UpdateWholesaleProfileRequestBuyerRequirementsQuestionsFromJSON,
  UpdateWholesaleProfileRequestBuyerRequirementsQuestionsFromJSONTyped,
  UpdateWholesaleProfileRequestBuyerRequirementsQuestionsToJSON,
} from './UpdateWholesaleProfileRequestBuyerRequirementsQuestions.ts';

export interface UpdateWholesaleProfileRequestBuyerRequirements {
  requireResaleCert?: boolean;
  certStates?: Array<string>;
  requireTaxId?: boolean;
  questions?: Array<UpdateWholesaleProfileRequestBuyerRequirementsQuestions>;
}

export function UpdateWholesaleProfileRequestBuyerRequirementsFromJSON(json: any): UpdateWholesaleProfileRequestBuyerRequirements {
  return UpdateWholesaleProfileRequestBuyerRequirementsFromJSONTyped(json, false);
}

export function UpdateWholesaleProfileRequestBuyerRequirementsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleProfileRequestBuyerRequirements {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'requireResaleCert': !exists(json, 'requireResaleCert') ? undefined : json['requireResaleCert'],
    'certStates': !exists(json, 'certStates') ? undefined : json['certStates'],
    'requireTaxId': !exists(json, 'requireTaxId') ? undefined : json['requireTaxId'],
    'questions': !exists(json, 'questions') ? undefined : ((json['questions'] as Array<any>).map(UpdateWholesaleProfileRequestBuyerRequirementsQuestionsFromJSON)),
  };
}

export function UpdateWholesaleProfileRequestBuyerRequirementsToJSON(value?: UpdateWholesaleProfileRequestBuyerRequirements | null): any {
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
    'questions': value.questions === undefined ? undefined : ((value.questions as Array<any>).map(UpdateWholesaleProfileRequestBuyerRequirementsQuestionsToJSON)),
  };
}

