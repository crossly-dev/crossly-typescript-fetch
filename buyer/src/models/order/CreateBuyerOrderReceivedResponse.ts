import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerOrderReceivedResponseData,
  CreateBuyerOrderReceivedResponseDataFromJSON,
  CreateBuyerOrderReceivedResponseDataFromJSONTyped,
  CreateBuyerOrderReceivedResponseDataToJSON,
} from './CreateBuyerOrderReceivedResponseData.ts';

export interface CreateBuyerOrderReceivedResponse {
  data: CreateBuyerOrderReceivedResponseData;
}

export function CreateBuyerOrderReceivedResponseFromJSON(json: any): CreateBuyerOrderReceivedResponse {
  return CreateBuyerOrderReceivedResponseFromJSONTyped(json, false);
}

export function CreateBuyerOrderReceivedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerOrderReceivedResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerOrderReceivedResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerOrderReceivedResponseToJSON(value?: CreateBuyerOrderReceivedResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerOrderReceivedResponseDataToJSON(value.data),
  };
}

