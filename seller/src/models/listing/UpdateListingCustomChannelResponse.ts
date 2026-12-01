import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateListingCustomChannelResponseData,
  UpdateListingCustomChannelResponseDataFromJSON,
  UpdateListingCustomChannelResponseDataFromJSONTyped,
  UpdateListingCustomChannelResponseDataToJSON,
} from './UpdateListingCustomChannelResponseData.ts';

export interface UpdateListingCustomChannelResponse {
  data: UpdateListingCustomChannelResponseData;
}

export function UpdateListingCustomChannelResponseFromJSON(json: any): UpdateListingCustomChannelResponse {
  return UpdateListingCustomChannelResponseFromJSONTyped(json, false);
}

export function UpdateListingCustomChannelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingCustomChannelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateListingCustomChannelResponseDataFromJSON(json['data']),
  };
}

export function UpdateListingCustomChannelResponseToJSON(value?: UpdateListingCustomChannelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateListingCustomChannelResponseDataToJSON(value.data),
  };
}

