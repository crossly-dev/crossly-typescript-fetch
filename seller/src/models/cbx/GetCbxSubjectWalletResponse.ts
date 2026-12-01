import { exists, mapValues } from '../../runtime.ts';
import {
  GetCbxSubjectWalletResponseData,
  GetCbxSubjectWalletResponseDataFromJSON,
  GetCbxSubjectWalletResponseDataFromJSONTyped,
  GetCbxSubjectWalletResponseDataToJSON,
} from './GetCbxSubjectWalletResponseData.ts';

export interface GetCbxSubjectWalletResponse {
  data?: GetCbxSubjectWalletResponseData | null;
}

export function GetCbxSubjectWalletResponseFromJSON(json: any): GetCbxSubjectWalletResponse {
  return GetCbxSubjectWalletResponseFromJSONTyped(json, false);
}

export function GetCbxSubjectWalletResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxSubjectWalletResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : GetCbxSubjectWalletResponseDataFromJSON(json['data']),
  };
}

export function GetCbxSubjectWalletResponseToJSON(value?: GetCbxSubjectWalletResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCbxSubjectWalletResponseDataToJSON(value.data),
  };
}

