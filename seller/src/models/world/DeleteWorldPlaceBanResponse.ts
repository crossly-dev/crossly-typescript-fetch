import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteWorldPlaceBanResponseData,
  DeleteWorldPlaceBanResponseDataFromJSON,
  DeleteWorldPlaceBanResponseDataFromJSONTyped,
  DeleteWorldPlaceBanResponseDataToJSON,
} from './DeleteWorldPlaceBanResponseData.ts';

export interface DeleteWorldPlaceBanResponse {
  data: DeleteWorldPlaceBanResponseData;
}

export function DeleteWorldPlaceBanResponseFromJSON(json: any): DeleteWorldPlaceBanResponse {
  return DeleteWorldPlaceBanResponseFromJSONTyped(json, false);
}

export function DeleteWorldPlaceBanResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldPlaceBanResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteWorldPlaceBanResponseDataFromJSON(json['data']),
  };
}

export function DeleteWorldPlaceBanResponseToJSON(value?: DeleteWorldPlaceBanResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteWorldPlaceBanResponseDataToJSON(value.data),
  };
}

