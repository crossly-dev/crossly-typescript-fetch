import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldWalletResponseData,
  GetWorldWalletResponseDataFromJSON,
  GetWorldWalletResponseDataFromJSONTyped,
  GetWorldWalletResponseDataToJSON,
} from './GetWorldWalletResponseData.ts';

export interface GetWorldWalletResponse {
  data: GetWorldWalletResponseData;
}

export function GetWorldWalletResponseFromJSON(json: any): GetWorldWalletResponse {
  return GetWorldWalletResponseFromJSONTyped(json, false);
}

export function GetWorldWalletResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWalletResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldWalletResponseDataFromJSON(json['data']),
  };
}

export function GetWorldWalletResponseToJSON(value?: GetWorldWalletResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldWalletResponseDataToJSON(value.data),
  };
}

