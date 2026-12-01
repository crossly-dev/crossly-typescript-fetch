import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketOpeningWaitlistResponse {
  refCode: string;
  invites: number;
  position: number;
  of: number;
  slug: string;
}

export function CreateVaultMarketOpeningWaitlistResponseFromJSON(json: any): CreateVaultMarketOpeningWaitlistResponse {
  return CreateVaultMarketOpeningWaitlistResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketOpeningWaitlistResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOpeningWaitlistResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'refCode': json['refCode'],
    'invites': json['invites'],
    'position': json['position'],
    'of': json['of'],
    'slug': json['slug'],
  };
}

export function CreateVaultMarketOpeningWaitlistResponseToJSON(value?: CreateVaultMarketOpeningWaitlistResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'refCode': value.refCode,
    'invites': value.invites,
    'position': value.position,
    'of': value.of,
    'slug': value.slug,
  };
}

