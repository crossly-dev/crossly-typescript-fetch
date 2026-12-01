import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteDropResponse,
  DeleteDropResponseFromJSON,
  DeleteDropResponseFromJSONTyped,
  DeleteDropResponseToJSON,
} from '../drop/DeleteDropResponse.ts';

export interface DeleteWorldJobShiftResponse {
  data: DeleteDropResponse;
}

export function DeleteWorldJobShiftResponseFromJSON(json: any): DeleteWorldJobShiftResponse {
  return DeleteWorldJobShiftResponseFromJSONTyped(json, false);
}

export function DeleteWorldJobShiftResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldJobShiftResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteDropResponseFromJSON(json['data']),
  };
}

export function DeleteWorldJobShiftResponseToJSON(value?: DeleteWorldJobShiftResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteDropResponseToJSON(value.data),
  };
}

