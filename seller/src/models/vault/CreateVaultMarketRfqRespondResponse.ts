import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketRfqRespondResponse {
  mine?: boolean | null;
  id: string;
  priceCents: number;
  quantity: number;
  status: string;
  expiresAt: string;
  createdAt: string;
}

export function CreateVaultMarketRfqRespondResponseFromJSON(json: any): CreateVaultMarketRfqRespondResponse {
  return CreateVaultMarketRfqRespondResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketRfqRespondResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketRfqRespondResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mine': !exists(json, 'mine') ? undefined : json['mine'],
    'id': json['id'],
    'priceCents': json['priceCents'],
    'quantity': json['quantity'],
    'status': json['status'],
    'expiresAt': json['expiresAt'],
    'createdAt': json['createdAt'],
  };
}

export function CreateVaultMarketRfqRespondResponseToJSON(value?: CreateVaultMarketRfqRespondResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mine': value.mine,
    'id': value.id,
    'priceCents': value.priceCents,
    'quantity': value.quantity,
    'status': value.status,
    'expiresAt': value.expiresAt,
    'createdAt': value.createdAt,
  };
}

