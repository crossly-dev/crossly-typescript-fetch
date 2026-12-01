import { exists, mapValues } from '../../runtime.ts';
export interface GetBookTaxProfileResponseData {
  _exists: boolean;
  timezone: string;
  filingStatus?: string | null;
  state?: string | null;
  setAsideRateBps: number;
  federalRateBps?: number | null;
  stateRateBps?: number | null;
  accountingMethod: string;
  businessName?: string | null;
  ein?: string | null;
  address?: string | null;
  updatedAt?: string | null;
}

export function GetBookTaxProfileResponseDataFromJSON(json: any): GetBookTaxProfileResponseData {
  return GetBookTaxProfileResponseDataFromJSONTyped(json, false);
}

export function GetBookTaxProfileResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookTaxProfileResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    '_exists': json['exists'],
    'timezone': json['timezone'],
    'filingStatus': !exists(json, 'filingStatus') ? undefined : json['filingStatus'],
    'state': !exists(json, 'state') ? undefined : json['state'],
    'setAsideRateBps': json['setAsideRateBps'],
    'federalRateBps': !exists(json, 'federalRateBps') ? undefined : json['federalRateBps'],
    'stateRateBps': !exists(json, 'stateRateBps') ? undefined : json['stateRateBps'],
    'accountingMethod': json['accountingMethod'],
    'businessName': !exists(json, 'businessName') ? undefined : json['businessName'],
    'ein': !exists(json, 'ein') ? undefined : json['ein'],
    'address': !exists(json, 'address') ? undefined : json['address'],
    'updatedAt': !exists(json, 'updatedAt') ? undefined : json['updatedAt'],
  };
}

export function GetBookTaxProfileResponseDataToJSON(value?: GetBookTaxProfileResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'exists': value._exists,
    'timezone': value.timezone,
    'filingStatus': value.filingStatus,
    'state': value.state,
    'setAsideRateBps': value.setAsideRateBps,
    'federalRateBps': value.federalRateBps,
    'stateRateBps': value.stateRateBps,
    'accountingMethod': value.accountingMethod,
    'businessName': value.businessName,
    'ein': value.ein,
    'address': value.address,
    'updatedAt': value.updatedAt,
  };
}

