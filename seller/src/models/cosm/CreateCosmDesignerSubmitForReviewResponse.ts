import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCosmDesignerSubmitForReviewResponseData,
  CreateCosmDesignerSubmitForReviewResponseDataFromJSON,
  CreateCosmDesignerSubmitForReviewResponseDataFromJSONTyped,
  CreateCosmDesignerSubmitForReviewResponseDataToJSON,
} from './CreateCosmDesignerSubmitForReviewResponseData.ts';

export interface CreateCosmDesignerSubmitForReviewResponse {
  data: CreateCosmDesignerSubmitForReviewResponseData;
}

export function CreateCosmDesignerSubmitForReviewResponseFromJSON(json: any): CreateCosmDesignerSubmitForReviewResponse {
  return CreateCosmDesignerSubmitForReviewResponseFromJSONTyped(json, false);
}

export function CreateCosmDesignerSubmitForReviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerSubmitForReviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCosmDesignerSubmitForReviewResponseDataFromJSON(json['data']),
  };
}

export function CreateCosmDesignerSubmitForReviewResponseToJSON(value?: CreateCosmDesignerSubmitForReviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCosmDesignerSubmitForReviewResponseDataToJSON(value.data),
  };
}

