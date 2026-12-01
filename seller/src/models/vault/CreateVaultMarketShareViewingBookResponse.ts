import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketShareViewingBookResponse {
  dayId: string;
  guests: number;
}

export function CreateVaultMarketShareViewingBookResponseFromJSON(json: any): CreateVaultMarketShareViewingBookResponse {
  return CreateVaultMarketShareViewingBookResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketShareViewingBookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareViewingBookResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'dayId': json['dayId'],
    'guests': json['guests'],
  };
}

export function CreateVaultMarketShareViewingBookResponseToJSON(value?: CreateVaultMarketShareViewingBookResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'dayId': value.dayId,
    'guests': value.guests,
  };
}

