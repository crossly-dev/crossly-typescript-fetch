import { exists, mapValues } from '../../runtime.ts';
export interface UpdateBookTaxProfileRequest {
  timezone?: string;
  filingStatus?: UpdateBookTaxProfileRequestFilingStatusEnum;
  state?: string | null;
  setAsideRateBps?: number;
  federalRateBps?: number | null;
  stateRateBps?: number | null;
  accountingMethod?: UpdateBookTaxProfileRequestAccountingMethodEnum;
  businessName?: string | null;
  ein?: string | null;
  address?: string | null;
}

export enum UpdateBookTaxProfileRequestFilingStatusEnum {
  Single = 'single',
  MarriedJoint = 'married_joint',
  MarriedSeparate = 'married_separate',
  HeadOfHousehold = 'head_of_household'
}/**
*/
export enum UpdateBookTaxProfileRequestAccountingMethodEnum {
  Cash = 'cash',
  Accrual = 'accrual'
}

export function UpdateBookTaxProfileRequestFromJSON(json: any): UpdateBookTaxProfileRequest {
  return UpdateBookTaxProfileRequestFromJSONTyped(json, false);
}

export function UpdateBookTaxProfileRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBookTaxProfileRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'timezone': !exists(json, 'timezone') ? undefined : json['timezone'],
    'filingStatus': !exists(json, 'filingStatus') ? undefined : json['filingStatus'],
    'state': !exists(json, 'state') ? undefined : json['state'],
    'setAsideRateBps': !exists(json, 'setAsideRateBps') ? undefined : json['setAsideRateBps'],
    'federalRateBps': !exists(json, 'federalRateBps') ? undefined : json['federalRateBps'],
    'stateRateBps': !exists(json, 'stateRateBps') ? undefined : json['stateRateBps'],
    'accountingMethod': !exists(json, 'accountingMethod') ? undefined : json['accountingMethod'],
    'businessName': !exists(json, 'businessName') ? undefined : json['businessName'],
    'ein': !exists(json, 'ein') ? undefined : json['ein'],
    'address': !exists(json, 'address') ? undefined : json['address'],
  };
}

export function UpdateBookTaxProfileRequestToJSON(value?: UpdateBookTaxProfileRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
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
  };
}

