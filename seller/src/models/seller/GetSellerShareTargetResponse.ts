import { exists, mapValues } from '../../runtime.ts';
import {
  GetSellerShareTargetResponseData,
  GetSellerShareTargetResponseDataFromJSON,
  GetSellerShareTargetResponseDataFromJSONTyped,
  GetSellerShareTargetResponseDataToJSON,
} from './GetSellerShareTargetResponseData.ts';

export interface GetSellerShareTargetResponse {
  data: GetSellerShareTargetResponseData;
}

export function GetSellerShareTargetResponseFromJSON(json: any): GetSellerShareTargetResponse {
  return GetSellerShareTargetResponseFromJSONTyped(json, false);
}

export function GetSellerShareTargetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerShareTargetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetSellerShareTargetResponseDataFromJSON(json['data']),
  };
}

export function GetSellerShareTargetResponseToJSON(value?: GetSellerShareTargetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetSellerShareTargetResponseDataToJSON(value.data),
  };
}

