import { exists, mapValues } from '../../runtime.ts';
import {
  OkResponse,
  OkResponseFromJSON,
  OkResponseFromJSONTyped,
  OkResponseToJSON,
} from '../common/OkResponse.ts';

export interface DeleteLiveClipResponse {
  data: OkResponse;
}

export function DeleteLiveClipResponseFromJSON(json: any): DeleteLiveClipResponse {
  return DeleteLiveClipResponseFromJSONTyped(json, false);
}

export function DeleteLiveClipResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteLiveClipResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': OkResponseFromJSON(json['data']),
  };
}

export function DeleteLiveClipResponseToJSON(value?: DeleteLiveClipResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': OkResponseToJSON(value.data),
  };
}

