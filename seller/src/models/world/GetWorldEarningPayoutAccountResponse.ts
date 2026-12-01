import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldEarningPayoutAccountResponseData,
  GetWorldEarningPayoutAccountResponseDataFromJSON,
  GetWorldEarningPayoutAccountResponseDataFromJSONTyped,
  GetWorldEarningPayoutAccountResponseDataToJSON,
} from './GetWorldEarningPayoutAccountResponseData.ts';

export interface GetWorldEarningPayoutAccountResponse {
  data: GetWorldEarningPayoutAccountResponseData;
}

export function GetWorldEarningPayoutAccountResponseFromJSON(json: any): GetWorldEarningPayoutAccountResponse {
  return GetWorldEarningPayoutAccountResponseFromJSONTyped(json, false);
}

export function GetWorldEarningPayoutAccountResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldEarningPayoutAccountResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldEarningPayoutAccountResponseDataFromJSON(json['data']),
  };
}

export function GetWorldEarningPayoutAccountResponseToJSON(value?: GetWorldEarningPayoutAccountResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldEarningPayoutAccountResponseDataToJSON(value.data),
  };
}

