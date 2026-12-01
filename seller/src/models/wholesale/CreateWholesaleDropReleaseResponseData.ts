import { exists, mapValues } from '../../runtime.ts';
export interface CreateWholesaleDropReleaseResponseData {
  invoiced: number;
  balanceCents: number;
  invoiceIds: Array<string>;
}

export function CreateWholesaleDropReleaseResponseDataFromJSON(json: any): CreateWholesaleDropReleaseResponseData {
  return CreateWholesaleDropReleaseResponseDataFromJSONTyped(json, false);
}

export function CreateWholesaleDropReleaseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleDropReleaseResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'invoiced': json['invoiced'],
    'balanceCents': json['balanceCents'],
    'invoiceIds': json['invoiceIds'],
  };
}

export function CreateWholesaleDropReleaseResponseDataToJSON(value?: CreateWholesaleDropReleaseResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'invoiced': value.invoiced,
    'balanceCents': value.balanceCents,
    'invoiceIds': value.invoiceIds,
  };
}

