import { exists, mapValues } from '../../runtime.ts';
export interface GetPayoutWalletResponseDataOneOf1Methods {
  id: string;
  kind: GetPayoutWalletResponseDataOneOf1MethodsKindEnum;
  /**
   * "Chase •••• 6789" / "Visa debit •••• 4242".
   */
  label: string;
  last4?: string | null;
  currency?: string | null;
  isDefault: boolean;
  /**
   * Stripe says this destination accepts `method: instant`.
   */
  instantEligible: boolean;
}

export enum GetPayoutWalletResponseDataOneOf1MethodsKindEnum {
  Card = 'card',
  BankAccount = 'bank_account'
}

export function GetPayoutWalletResponseDataOneOf1MethodsFromJSON(json: any): GetPayoutWalletResponseDataOneOf1Methods {
  return GetPayoutWalletResponseDataOneOf1MethodsFromJSONTyped(json, false);
}

export function GetPayoutWalletResponseDataOneOf1MethodsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPayoutWalletResponseDataOneOf1Methods {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'label': json['label'],
    'last4': !exists(json, 'last4') ? undefined : json['last4'],
    'currency': !exists(json, 'currency') ? undefined : json['currency'],
    'isDefault': json['isDefault'],
    'instantEligible': json['instantEligible'],
  };
}

export function GetPayoutWalletResponseDataOneOf1MethodsToJSON(value?: GetPayoutWalletResponseDataOneOf1Methods | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'label': value.label,
    'last4': value.last4,
    'currency': value.currency,
    'isDefault': value.isDefault,
    'instantEligible': value.instantEligible,
  };
}

