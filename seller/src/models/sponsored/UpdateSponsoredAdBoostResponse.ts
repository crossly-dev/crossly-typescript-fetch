import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateSponsoredAdBoostResponseData,
  UpdateSponsoredAdBoostResponseDataFromJSON,
  UpdateSponsoredAdBoostResponseDataFromJSONTyped,
  UpdateSponsoredAdBoostResponseDataToJSON,
} from './UpdateSponsoredAdBoostResponseData.ts';

export interface UpdateSponsoredAdBoostResponse {
  data: UpdateSponsoredAdBoostResponseData;
}

export function UpdateSponsoredAdBoostResponseFromJSON(json: any): UpdateSponsoredAdBoostResponse {
  return UpdateSponsoredAdBoostResponseFromJSONTyped(json, false);
}

export function UpdateSponsoredAdBoostResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSponsoredAdBoostResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateSponsoredAdBoostResponseDataFromJSON(json['data']),
  };
}

export function UpdateSponsoredAdBoostResponseToJSON(value?: UpdateSponsoredAdBoostResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateSponsoredAdBoostResponseDataToJSON(value.data),
  };
}

