import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerCartQuoteResponseData,
  CreateBuyerCartQuoteResponseDataFromJSON,
  CreateBuyerCartQuoteResponseDataFromJSONTyped,
  CreateBuyerCartQuoteResponseDataToJSON,
} from './CreateBuyerCartQuoteResponseData.ts';
import {
  CreateBuyerCartQuoteResponseMeta,
  CreateBuyerCartQuoteResponseMetaFromJSON,
  CreateBuyerCartQuoteResponseMetaFromJSONTyped,
  CreateBuyerCartQuoteResponseMetaToJSON,
} from './CreateBuyerCartQuoteResponseMeta.ts';

export interface CreateBuyerCartQuoteResponse {
  data: CreateBuyerCartQuoteResponseData;
  meta: CreateBuyerCartQuoteResponseMeta;
}

export function CreateBuyerCartQuoteResponseFromJSON(json: any): CreateBuyerCartQuoteResponse {
  return CreateBuyerCartQuoteResponseFromJSONTyped(json, false);
}

export function CreateBuyerCartQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCartQuoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerCartQuoteResponseDataFromJSON(json['data']),
    'meta': CreateBuyerCartQuoteResponseMetaFromJSON(json['meta']),
  };
}

export function CreateBuyerCartQuoteResponseToJSON(value?: CreateBuyerCartQuoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerCartQuoteResponseDataToJSON(value.data),
    'meta': CreateBuyerCartQuoteResponseMetaToJSON(value.meta),
  };
}

