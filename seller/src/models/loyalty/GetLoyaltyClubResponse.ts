import { exists, mapValues } from '../../runtime.ts';
import {
  GetLoyaltyClubResponseData,
  GetLoyaltyClubResponseDataFromJSON,
  GetLoyaltyClubResponseDataFromJSONTyped,
  GetLoyaltyClubResponseDataToJSON,
} from './GetLoyaltyClubResponseData.ts';

export interface GetLoyaltyClubResponse {
  data?: GetLoyaltyClubResponseData | null;
}

export function GetLoyaltyClubResponseFromJSON(json: any): GetLoyaltyClubResponse {
  return GetLoyaltyClubResponseFromJSONTyped(json, false);
}

export function GetLoyaltyClubResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLoyaltyClubResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : GetLoyaltyClubResponseDataFromJSON(json['data']),
  };
}

export function GetLoyaltyClubResponseToJSON(value?: GetLoyaltyClubResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetLoyaltyClubResponseDataToJSON(value.data),
  };
}

