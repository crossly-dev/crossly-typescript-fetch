import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteCustomChannelResponseData,
  DeleteCustomChannelResponseDataFromJSON,
  DeleteCustomChannelResponseDataFromJSONTyped,
  DeleteCustomChannelResponseDataToJSON,
} from './DeleteCustomChannelResponseData.ts';

export interface DeleteCustomChannelResponse {
  data: DeleteCustomChannelResponseData;
}

export function DeleteCustomChannelResponseFromJSON(json: any): DeleteCustomChannelResponse {
  return DeleteCustomChannelResponseFromJSONTyped(json, false);
}

export function DeleteCustomChannelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteCustomChannelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteCustomChannelResponseDataFromJSON(json['data']),
  };
}

export function DeleteCustomChannelResponseToJSON(value?: DeleteCustomChannelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteCustomChannelResponseDataToJSON(value.data),
  };
}

