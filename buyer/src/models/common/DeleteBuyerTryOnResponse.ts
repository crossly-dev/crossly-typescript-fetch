import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteBuyerTryOnResponseData,
  DeleteBuyerTryOnResponseDataFromJSON,
  DeleteBuyerTryOnResponseDataFromJSONTyped,
  DeleteBuyerTryOnResponseDataToJSON,
} from './DeleteBuyerTryOnResponseData.ts';

export interface DeleteBuyerTryOnResponse {
  data: DeleteBuyerTryOnResponseData;
}

export function DeleteBuyerTryOnResponseFromJSON(json: any): DeleteBuyerTryOnResponse {
  return DeleteBuyerTryOnResponseFromJSONTyped(json, false);
}

export function DeleteBuyerTryOnResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteBuyerTryOnResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteBuyerTryOnResponseDataFromJSON(json['data']),
  };
}

export function DeleteBuyerTryOnResponseToJSON(value?: DeleteBuyerTryOnResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteBuyerTryOnResponseDataToJSON(value.data),
  };
}

