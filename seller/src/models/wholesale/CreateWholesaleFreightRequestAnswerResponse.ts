import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWholesaleFreightRequestAnswerResponseData,
  CreateWholesaleFreightRequestAnswerResponseDataFromJSON,
  CreateWholesaleFreightRequestAnswerResponseDataFromJSONTyped,
  CreateWholesaleFreightRequestAnswerResponseDataToJSON,
} from './CreateWholesaleFreightRequestAnswerResponseData.ts';

export interface CreateWholesaleFreightRequestAnswerResponse {
  data: CreateWholesaleFreightRequestAnswerResponseData;
}

export function CreateWholesaleFreightRequestAnswerResponseFromJSON(json: any): CreateWholesaleFreightRequestAnswerResponse {
  return CreateWholesaleFreightRequestAnswerResponseFromJSONTyped(json, false);
}

export function CreateWholesaleFreightRequestAnswerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleFreightRequestAnswerResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWholesaleFreightRequestAnswerResponseDataFromJSON(json['data']),
  };
}

export function CreateWholesaleFreightRequestAnswerResponseToJSON(value?: CreateWholesaleFreightRequestAnswerResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWholesaleFreightRequestAnswerResponseDataToJSON(value.data),
  };
}

