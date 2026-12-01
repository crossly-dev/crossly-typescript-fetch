import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketOptionComboRfqAcceptResponse {
  rfqId: string;
  responseId: string;
  filledMilli: number;
  priceCents: number;
  comboId: string;
}

export function CreateVaultMarketOptionComboRfqAcceptResponseFromJSON(json: any): CreateVaultMarketOptionComboRfqAcceptResponse {
  return CreateVaultMarketOptionComboRfqAcceptResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketOptionComboRfqAcceptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionComboRfqAcceptResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rfqId': json['rfqId'],
    'responseId': json['responseId'],
    'filledMilli': json['filledMilli'],
    'priceCents': json['priceCents'],
    'comboId': json['comboId'],
  };
}

export function CreateVaultMarketOptionComboRfqAcceptResponseToJSON(value?: CreateVaultMarketOptionComboRfqAcceptResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rfqId': value.rfqId,
    'responseId': value.responseId,
    'filledMilli': value.filledMilli,
    'priceCents': value.priceCents,
    'comboId': value.comboId,
  };
}

