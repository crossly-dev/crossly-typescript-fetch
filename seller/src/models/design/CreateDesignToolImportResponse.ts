import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDesignToolImportResponseData,
  CreateDesignToolImportResponseDataFromJSON,
  CreateDesignToolImportResponseDataFromJSONTyped,
  CreateDesignToolImportResponseDataToJSON,
} from './CreateDesignToolImportResponseData.ts';

export interface CreateDesignToolImportResponse {
  data: CreateDesignToolImportResponseData;
}

export function CreateDesignToolImportResponseFromJSON(json: any): CreateDesignToolImportResponse {
  return CreateDesignToolImportResponseFromJSONTyped(json, false);
}

export function CreateDesignToolImportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDesignToolImportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateDesignToolImportResponseDataFromJSON(json['data']),
  };
}

export function CreateDesignToolImportResponseToJSON(value?: CreateDesignToolImportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateDesignToolImportResponseDataToJSON(value.data),
  };
}

