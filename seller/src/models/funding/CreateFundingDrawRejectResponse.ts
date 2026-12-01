import { exists, mapValues } from '../../runtime.ts';
import {
  CreateFundingDrawRejectResponseData,
  CreateFundingDrawRejectResponseDataFromJSON,
  CreateFundingDrawRejectResponseDataFromJSONTyped,
  CreateFundingDrawRejectResponseDataToJSON,
} from './CreateFundingDrawRejectResponseData.ts';

export interface CreateFundingDrawRejectResponse {
  data: CreateFundingDrawRejectResponseData;
}

export function CreateFundingDrawRejectResponseFromJSON(json: any): CreateFundingDrawRejectResponse {
  return CreateFundingDrawRejectResponseFromJSONTyped(json, false);
}

export function CreateFundingDrawRejectResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingDrawRejectResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateFundingDrawRejectResponseDataFromJSON(json['data']),
  };
}

export function CreateFundingDrawRejectResponseToJSON(value?: CreateFundingDrawRejectResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateFundingDrawRejectResponseDataToJSON(value.data),
  };
}

