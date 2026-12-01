import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerWholesaleUploadValidateResponseDataUnmatched {
  line: number;
  sku: string;
}

export function CreateBuyerWholesaleUploadValidateResponseDataUnmatchedFromJSON(json: any): CreateBuyerWholesaleUploadValidateResponseDataUnmatched {
  return CreateBuyerWholesaleUploadValidateResponseDataUnmatchedFromJSONTyped(json, false);
}

export function CreateBuyerWholesaleUploadValidateResponseDataUnmatchedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWholesaleUploadValidateResponseDataUnmatched {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'line': json['line'],
    'sku': json['sku'],
  };
}

export function CreateBuyerWholesaleUploadValidateResponseDataUnmatchedToJSON(value?: CreateBuyerWholesaleUploadValidateResponseDataUnmatched | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'line': value.line,
    'sku': value.sku,
  };
}

