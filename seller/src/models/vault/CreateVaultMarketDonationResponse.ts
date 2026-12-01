import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketDonationResponse {
  id: string;
  markCents?: number | null;
}

export function CreateVaultMarketDonationResponseFromJSON(json: any): CreateVaultMarketDonationResponse {
  return CreateVaultMarketDonationResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketDonationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketDonationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
  };
}

export function CreateVaultMarketDonationResponseToJSON(value?: CreateVaultMarketDonationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'markCents': value.markCents,
  };
}

