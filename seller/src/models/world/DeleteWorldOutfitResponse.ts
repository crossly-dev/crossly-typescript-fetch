import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteWorldOutfitResponseData,
  DeleteWorldOutfitResponseDataFromJSON,
  DeleteWorldOutfitResponseDataFromJSONTyped,
  DeleteWorldOutfitResponseDataToJSON,
} from './DeleteWorldOutfitResponseData.ts';

export interface DeleteWorldOutfitResponse {
  data: DeleteWorldOutfitResponseData;
}

export function DeleteWorldOutfitResponseFromJSON(json: any): DeleteWorldOutfitResponse {
  return DeleteWorldOutfitResponseFromJSONTyped(json, false);
}

export function DeleteWorldOutfitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldOutfitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteWorldOutfitResponseDataFromJSON(json['data']),
  };
}

export function DeleteWorldOutfitResponseToJSON(value?: DeleteWorldOutfitResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteWorldOutfitResponseDataToJSON(value.data),
  };
}

