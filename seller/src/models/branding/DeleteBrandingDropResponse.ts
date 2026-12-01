import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteBrandingDropResponseData,
  DeleteBrandingDropResponseDataFromJSON,
  DeleteBrandingDropResponseDataFromJSONTyped,
  DeleteBrandingDropResponseDataToJSON,
} from './DeleteBrandingDropResponseData.ts';

export interface DeleteBrandingDropResponse {
  data: DeleteBrandingDropResponseData;
}

export function DeleteBrandingDropResponseFromJSON(json: any): DeleteBrandingDropResponse {
  return DeleteBrandingDropResponseFromJSONTyped(json, false);
}

export function DeleteBrandingDropResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteBrandingDropResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteBrandingDropResponseDataFromJSON(json['data']),
  };
}

export function DeleteBrandingDropResponseToJSON(value?: DeleteBrandingDropResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteBrandingDropResponseDataToJSON(value.data),
  };
}

