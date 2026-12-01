import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateFundingAutorepayResponseData,
  UpdateFundingAutorepayResponseDataFromJSON,
  UpdateFundingAutorepayResponseDataFromJSONTyped,
  UpdateFundingAutorepayResponseDataToJSON,
} from './UpdateFundingAutorepayResponseData.ts';

export interface UpdateFundingAutorepayResponse {
  data: UpdateFundingAutorepayResponseData;
}

export function UpdateFundingAutorepayResponseFromJSON(json: any): UpdateFundingAutorepayResponse {
  return UpdateFundingAutorepayResponseFromJSONTyped(json, false);
}

export function UpdateFundingAutorepayResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateFundingAutorepayResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateFundingAutorepayResponseDataFromJSON(json['data']),
  };
}

export function UpdateFundingAutorepayResponseToJSON(value?: UpdateFundingAutorepayResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateFundingAutorepayResponseDataToJSON(value.data),
  };
}

