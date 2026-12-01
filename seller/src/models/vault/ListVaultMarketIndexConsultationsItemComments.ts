import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketIndexConsultationsItemComments {
  body: string;
  at: string;
}

export function ListVaultMarketIndexConsultationsItemCommentsFromJSON(json: any): ListVaultMarketIndexConsultationsItemComments {
  return ListVaultMarketIndexConsultationsItemCommentsFromJSONTyped(json, false);
}

export function ListVaultMarketIndexConsultationsItemCommentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketIndexConsultationsItemComments {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'body': json['body'],
    'at': json['at'],
  };
}

export function ListVaultMarketIndexConsultationsItemCommentsToJSON(value?: ListVaultMarketIndexConsultationsItemComments | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'body': value.body,
    'at': value.at,
  };
}

