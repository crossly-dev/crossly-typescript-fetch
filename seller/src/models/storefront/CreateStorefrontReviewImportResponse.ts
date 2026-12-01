import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStorefrontReviewImportResponseData,
  CreateStorefrontReviewImportResponseDataFromJSON,
  CreateStorefrontReviewImportResponseDataFromJSONTyped,
  CreateStorefrontReviewImportResponseDataToJSON,
} from './CreateStorefrontReviewImportResponseData.ts';

export interface CreateStorefrontReviewImportResponse {
  data: Array<CreateStorefrontReviewImportResponseData>;
}

export function CreateStorefrontReviewImportResponseFromJSON(json: any): CreateStorefrontReviewImportResponse {
  return CreateStorefrontReviewImportResponseFromJSONTyped(json, false);
}

export function CreateStorefrontReviewImportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontReviewImportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(CreateStorefrontReviewImportResponseDataFromJSON)),
  };
}

export function CreateStorefrontReviewImportResponseToJSON(value?: CreateStorefrontReviewImportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(CreateStorefrontReviewImportResponseDataToJSON)),
  };
}

