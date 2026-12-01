import { exists, mapValues } from '../../runtime.ts';
import {
  GetPayoutGrossForNetResponseData,
  GetPayoutGrossForNetResponseDataFromJSON,
  GetPayoutGrossForNetResponseDataFromJSONTyped,
  GetPayoutGrossForNetResponseDataToJSON,
} from './GetPayoutGrossForNetResponseData.ts';

export interface GetPayoutGrossForNetResponse {
  data: GetPayoutGrossForNetResponseData;
}

export function GetPayoutGrossForNetResponseFromJSON(json: any): GetPayoutGrossForNetResponse {
  return GetPayoutGrossForNetResponseFromJSONTyped(json, false);
}

export function GetPayoutGrossForNetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPayoutGrossForNetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetPayoutGrossForNetResponseDataFromJSON(json['data']),
  };
}

export function GetPayoutGrossForNetResponseToJSON(value?: GetPayoutGrossForNetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetPayoutGrossForNetResponseDataToJSON(value.data),
  };
}

