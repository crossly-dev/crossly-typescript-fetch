import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxWalletPaymentConfirmResponseData {
  paymentId: string;
  duplicate: boolean;
  releaseDecision: CreateCbxWalletPaymentConfirmResponseDataReleaseDecisionEnum;
  releaseReason: string;
  baseUnits: string;
  valueCents: number;
  centsPerToken: number;
  payerAddress: string;
  riskLevel?: string | null;
  riskExposures: Array<string>;
  screeningProvider?: string | null;
}

export enum CreateCbxWalletPaymentConfirmResponseDataReleaseDecisionEnum {
  Release = 'release',
  Review = 'review',
  Refuse = 'refuse'
}

export function CreateCbxWalletPaymentConfirmResponseDataFromJSON(json: any): CreateCbxWalletPaymentConfirmResponseData {
  return CreateCbxWalletPaymentConfirmResponseDataFromJSONTyped(json, false);
}

export function CreateCbxWalletPaymentConfirmResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxWalletPaymentConfirmResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'paymentId': json['paymentId'],
    'duplicate': json['duplicate'],
    'releaseDecision': json['releaseDecision'],
    'releaseReason': json['releaseReason'],
    'baseUnits': json['baseUnits'],
    'valueCents': json['valueCents'],
    'centsPerToken': json['centsPerToken'],
    'payerAddress': json['payerAddress'],
    'riskLevel': !exists(json, 'riskLevel') ? undefined : json['riskLevel'],
    'riskExposures': json['riskExposures'],
    'screeningProvider': !exists(json, 'screeningProvider') ? undefined : json['screeningProvider'],
  };
}

export function CreateCbxWalletPaymentConfirmResponseDataToJSON(value?: CreateCbxWalletPaymentConfirmResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'paymentId': value.paymentId,
    'duplicate': value.duplicate,
    'releaseDecision': value.releaseDecision,
    'releaseReason': value.releaseReason,
    'baseUnits': value.baseUnits,
    'valueCents': value.valueCents,
    'centsPerToken': value.centsPerToken,
    'payerAddress': value.payerAddress,
    'riskLevel': value.riskLevel,
    'riskExposures': value.riskExposures,
    'screeningProvider': value.screeningProvider,
  };
}

