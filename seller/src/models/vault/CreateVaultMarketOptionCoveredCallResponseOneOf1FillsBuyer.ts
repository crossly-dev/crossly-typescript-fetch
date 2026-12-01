import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketOptionCoveredCallResponseOneOf1FillsBuyer {
  userId: string;
  holderAccountId?: string | null;
  orderId?: string | null;
  positionId: string;
  feeCents: number;
  variationCents: number;
}

export function CreateVaultMarketOptionCoveredCallResponseOneOf1FillsBuyerFromJSON(json: any): CreateVaultMarketOptionCoveredCallResponseOneOf1FillsBuyer {
  return CreateVaultMarketOptionCoveredCallResponseOneOf1FillsBuyerFromJSONTyped(json, false);
}

export function CreateVaultMarketOptionCoveredCallResponseOneOf1FillsBuyerFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionCoveredCallResponseOneOf1FillsBuyer {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'holderAccountId': !exists(json, 'holderAccountId') ? undefined : json['holderAccountId'],
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'positionId': json['positionId'],
    'feeCents': json['feeCents'],
    'variationCents': json['variationCents'],
  };
}

export function CreateVaultMarketOptionCoveredCallResponseOneOf1FillsBuyerToJSON(value?: CreateVaultMarketOptionCoveredCallResponseOneOf1FillsBuyer | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'holderAccountId': value.holderAccountId,
    'orderId': value.orderId,
    'positionId': value.positionId,
    'feeCents': value.feeCents,
    'variationCents': value.variationCents,
  };
}

